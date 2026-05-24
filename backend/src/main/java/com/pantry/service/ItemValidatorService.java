package com.pantry.service;

import com.pantry.dto.ItemRequest;
import com.pantry.repository.CategoryRepository;
import com.pantry.repository.LocationRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;

@Service
@AllArgsConstructor
public class ItemValidatorService {

    private LocationRepository locationRepository;
    private CategoryRepository categoryRepository;

    public List<String> validate(ItemRequest request, Long pantryId) {
        List<String> errors = new ArrayList<>();

        if (request.getName() == null || request.getName().trim().isEmpty()) {
            errors.add("Наименование обязательно для заполнения");
        } else if (request.getName().trim().length() > 100) {
            errors.add("Наименование не может превышать 100 символов");
        }

        if (request.getLocationId() != null && !isLocationValid(request.getLocationId(), pantryId)) {
            errors.add("Указанное местоположение не существует или не принадлежит вашей кладовке");
        }

        if (request.getCategoryId() != null && !isCategoryValid(request.getCategoryId(), pantryId)) {
            errors.add("Указанная категория не существует или не принадлежит вашей кладовке");
        }

        return errors;
    }

    public boolean isNameValid(String name) {
        return name != null && !name.trim().isEmpty() && name.trim().length() <= 100;
    }

    public boolean isLocationValid(Long locationId, Long pantryId) {
        if (locationId == null) {
            return true;
        }

        return locationRepository.findById(locationId)
                .map(loc -> loc.getPantry() != null && loc.getPantry().getId().equals(pantryId))
                .orElse(false);
    }

    public boolean isCategoryValid(Long categoryId, Long pantryId) {
        if (categoryId == null) {
            return true;
        }

        return categoryRepository.findById(categoryId)
                .map(category -> category.getPantry() != null && category.getPantry().getId().equals(pantryId))
                .orElse(false);
    }
}
