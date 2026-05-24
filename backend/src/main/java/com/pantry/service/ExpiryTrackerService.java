package com.pantry.service;

import com.pantry.model.Item;
import com.pantry.model.ItemStatus;
import com.pantry.repository.ItemRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class ExpiryTrackerService {

    private ItemRepository itemRepository;

    public List<Item> getExpiringItems(int daysBefore, Long pantryId) {
        LocalDate today = LocalDate.now();
        LocalDate expiryDate = today.plusDays(daysBefore);
        List<Item> items = itemRepository.findByExpirationDateBetweenAndStatus(today, expiryDate, ItemStatus.ACTIVE);
        return items.stream()
                .filter(item -> item.getPantry() != null && item.getPantry().getId().equals(pantryId))
                .collect(Collectors.toList());
    }

    public List<Item> getExpiredItems(Long pantryId) {
        List<Item> items = itemRepository.findByExpirationDateBeforeAndStatus(LocalDate.now(), ItemStatus.ACTIVE);
        return items.stream()
                .filter(item -> item.getPantry() != null && item.getPantry().getId().equals(pantryId))
                .collect(Collectors.toList());
    }

    @Transactional
    public void checkAndUpdateStatus(Long itemId) {
        Item item = itemRepository.findById(itemId).orElse(null);
        if (item != null && item.getExpirationDate() != null &&
                item.getExpirationDate().isBefore(LocalDate.now()) &&
                item.getStatus() == ItemStatus.ACTIVE) {
            item.setStatus(ItemStatus.EXPIRED);
            itemRepository.save(item);
        }
    }

    @Transactional
    public int updateAllExpiredStatuses() {
        return itemRepository.updateExpiredStatus();
    }
}