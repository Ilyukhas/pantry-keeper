package com.pantry.service;

import com.pantry.model.Category;
import com.pantry.model.Item;
import com.pantry.model.Pantry;
import com.pantry.repository.CategoryRepository;
import com.pantry.repository.ItemRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@AllArgsConstructor
public class CategoryService {

    private CategoryRepository categoryRepository;
    private ItemRepository itemRepository;
    private PantryService pantryService;

    public List<Category> getCategoriesByPantry(Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        return categoryRepository.findByPantryId(pantryId);
    }

    public Category getCategoryById(Long categoryId) {
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found with id: " + categoryId));
    }

    public Category createCategory(Long pantryId, String username, String name) {
        Pantry pantry = pantryService.getPantry(pantryId, username);
        String normalizedName = name == null ? "" : name.trim();

        if (normalizedName.isEmpty()) {
            throw new RuntimeException("Введите название категории");
        }

        if (categoryRepository.existsByNameAndPantryId(normalizedName, pantryId)) {
            throw new RuntimeException("Категория с таким именем уже существует");
        }

        Category category = new Category();
        category.setName(normalizedName);
        category.setPantry(pantry);

        return categoryRepository.save(category);
    }

    @Transactional
    public void deleteCategory(Long categoryId, Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        Category category = categoryRepository.findByIdAndPantryId(categoryId, pantryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        List<Item> items = itemRepository.findByCategoryIdAndPantryId(categoryId, pantryId);
        for (Item item : items) {
            item.setCategory(null);
        }
        itemRepository.saveAll(items);
        categoryRepository.delete(category);
    }
}
