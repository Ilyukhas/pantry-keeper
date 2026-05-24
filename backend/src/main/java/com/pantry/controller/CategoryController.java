package com.pantry.controller;

import com.pantry.dto.CategoryRequest;
import com.pantry.model.Category;
import com.pantry.service.CategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private CategoryService categoryService;

    // Конструктор для внедрения зависимости
    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/pantry/{pantryId}")
    public ResponseEntity<List<Category>> getCategories(@PathVariable Long pantryId) {
        return ResponseEntity.ok(categoryService.getCategoriesByPantry(pantryId, getCurrentUsername()));
    }

    @PostMapping("/pantry/{pantryId}")
    public ResponseEntity<?> createCategory(@PathVariable Long pantryId, @RequestBody CategoryRequest request) {
        try {
            String name = request.getName();

            Category category = categoryService.createCategory(pantryId, getCurrentUsername(), name);
            return ResponseEntity.ok(category);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{categoryId}/pantry/{pantryId}")
    public ResponseEntity<?> deleteCategory(@PathVariable Long categoryId, @PathVariable Long pantryId) {
        try {
            categoryService.deleteCategory(categoryId, pantryId, getCurrentUsername());
            return ResponseEntity.ok("Категория удалена");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}