package com.pantry.service;

import com.pantry.dto.ItemRequest;
import com.pantry.model.*;
import com.pantry.repository.ItemRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.criteria.Predicate;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@AllArgsConstructor
public class ItemService {

    private ItemRepository itemRepository;
    private PantryService pantryService;
    private CategoryService categoryService;
    private LocationService locationService;
    private ItemValidatorService itemValidatorService;

    public List<Item> getItemsByPantry(Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        return itemRepository.findByPantryId(pantryId);
    }

    @Transactional
    public Item addItem(Long pantryId, String username, ItemRequest request) {
        validateItem(request, pantryId);
        Pantry pantry = pantryService.getPantry(pantryId, username);

        Item item = new Item();
        item.setPantry(pantry);
        item.setAddedDate(LocalDate.now());
        applyItemRequest(item, request, pantryId);

        return itemRepository.save(item);
    }

    @Transactional
    public Item updateItem(Long itemId, Long pantryId, String username, ItemRequest request) {
        validateItem(request, pantryId);
        pantryService.getPantry(pantryId, username);

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Предмет не найден"));

        if (item.getPantry() == null || !item.getPantry().getId().equals(pantryId)) {
            throw new RuntimeException("Нет доступа к этому предмету");
        }

        applyItemRequest(item, request, pantryId);
        return itemRepository.save(item);
    }

    private void validateItem(ItemRequest request, Long pantryId) {
        List<String> errors = itemValidatorService.validate(request, pantryId);
        if (!errors.isEmpty()) {
            throw new RuntimeException(String.join("; ", errors));
        }
    }

    private void applyItemRequest(Item item, ItemRequest request, Long pantryId) {
        item.setName(request.getName().trim());
        item.setDescription(request.getDescription() == null ? null : request.getDescription().trim());
        item.setExpirationDate(request.getExpirationDate());

        if (request.getExpirationDate() != null && request.getExpirationDate().isBefore(LocalDate.now())) {
            item.setStatus(ItemStatus.EXPIRED);
        } else {
            item.setStatus(ItemStatus.ACTIVE);
        }

        if (request.getCategoryId() != null) {
            Category category = categoryService.getCategoryById(request.getCategoryId());
            if (category.getPantry() == null || !category.getPantry().getId().equals(pantryId)) {
                throw new RuntimeException("Категория не принадлежит выбранной кладовке");
            }
            item.setCategory(category);
        } else {
            item.setCategory(null);
        }

        if (request.getLocationId() != null) {
            Location location = locationService.getLocationById(request.getLocationId());
            if (location.getPantry() == null || !location.getPantry().getId().equals(pantryId)) {
                throw new RuntimeException("Местоположение не принадлежит выбранной кладовке");
            }
            item.setLocation(location);
        } else {
            item.setLocation(null);
        }
    }

    @Transactional
    public void removeItem(Long itemId, Long pantryId, String username, String reason) {
        pantryService.getPantry(pantryId, username);
        Item item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Предмет не найден"));

        if (item.getPantry() == null || !item.getPantry().getId().equals(pantryId)) {
            throw new RuntimeException("Нет доступа к этому предмету");
        }

        itemRepository.delete(item);
    }

    @Transactional
    public int deleteBatch(List<Long> itemIds, Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        return itemRepository.deleteBatchByIds(itemIds, pantryId);
    }

    public List<Item> searchItems(SearchFilter filter, String username) {
        pantryService.getPantry(filter.getPantryId(), username);

        Specification<Item> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            predicates.add(cb.equal(root.get("pantry").get("id"), filter.getPantryId()));

            if (filter.getQuery() != null && !filter.getQuery().isEmpty()) {
                String pattern = "%" + filter.getQuery().toLowerCase() + "%";
                Predicate namePredicate = cb.like(cb.lower(root.get("name")), pattern);
                Predicate descPredicate = cb.like(cb.lower(root.get("description")), pattern);
                predicates.add(cb.or(namePredicate, descPredicate));
            }

            if (filter.getCategoryId() != null) {
                predicates.add(cb.equal(root.get("category").get("id"), filter.getCategoryId()));
            }

            if (filter.getLocationId() != null) {
                predicates.add(cb.equal(root.get("location").get("id"), filter.getLocationId()));
            }

            if (filter.getStatus() != null) {
                predicates.add(cb.equal(root.get("status"), filter.getStatus()));
            }

            if (filter.getDaysToExpire() != null && filter.getDaysToExpire() > 0) {
                LocalDate today = LocalDate.now();
                LocalDate expiryDate = today.plusDays(filter.getDaysToExpire());
                predicates.add(cb.between(root.get("expirationDate"), today, expiryDate));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return itemRepository.findAll(spec);
    }

    public List<Item> getExpiredItems(Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        return itemRepository.findByStatusAndPantryId(ItemStatus.EXPIRED, pantryId);
    }
}
