package com.pantry.controller;

import com.pantry.dto.ItemRequest;
import com.pantry.model.Item;
import com.pantry.model.SearchFilter;
import com.pantry.service.ItemService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/items")
@AllArgsConstructor
public class ItemController {

    private ItemService itemService;

    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/pantry/{pantryId}")
    public ResponseEntity<List<Item>> getItems(@PathVariable Long pantryId) {
        return ResponseEntity.ok(itemService.getItemsByPantry(pantryId, getCurrentUsername()));
    }

    @PostMapping("/pantry/{pantryId}")
    public ResponseEntity<?> addItem(@PathVariable Long pantryId, @RequestBody ItemRequest request) {
        try {
            Item item = itemService.addItem(pantryId, getCurrentUsername(), request);
            return ResponseEntity.ok(item);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    @PutMapping("/{itemId}/pantry/{pantryId}")
    public ResponseEntity<?> updateItem(@PathVariable Long itemId, @PathVariable Long pantryId, @RequestBody ItemRequest request) {
        try {
            Item item = itemService.updateItem(itemId, pantryId, getCurrentUsername(), request);
            return ResponseEntity.ok(item);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{itemId}/pantry/{pantryId}")
    public ResponseEntity<?> removeItem(@PathVariable Long itemId, @PathVariable Long pantryId, @RequestParam String reason) {
        try {
            itemService.removeItem(itemId, pantryId, getCurrentUsername(), reason);
            return ResponseEntity.ok("Предмет удален");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/batch/pantry/{pantryId}")
    public ResponseEntity<?> deleteBatch(@PathVariable Long pantryId, @RequestBody List<Long> itemIds) {
        try {
            int deleted = itemService.deleteBatch(itemIds, pantryId, getCurrentUsername());
            return ResponseEntity.ok("Удалено предметов: " + deleted);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/search")
    public ResponseEntity<List<Item>> search(@RequestBody SearchFilter filter) {
        return ResponseEntity.ok(itemService.searchItems(filter, getCurrentUsername()));
    }

    @GetMapping("/expired/pantry/{pantryId}")
    public ResponseEntity<List<Item>> getExpired(@PathVariable Long pantryId) {
        return ResponseEntity.ok(itemService.getExpiredItems(pantryId, getCurrentUsername()));
    }
}