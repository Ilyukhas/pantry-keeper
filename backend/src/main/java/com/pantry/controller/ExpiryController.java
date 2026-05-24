package com.pantry.controller;

import com.pantry.model.Item;
import com.pantry.service.ExpiryTrackerService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/expiry")
@AllArgsConstructor
public class ExpiryController {

    private ExpiryTrackerService expiryTrackerService;

    @GetMapping("/expiring/{pantryId}")
    public ResponseEntity<List<Item>> getExpiringItems(@PathVariable Long pantryId, @RequestParam int days) {
        return ResponseEntity.ok(expiryTrackerService.getExpiringItems(days, pantryId));
    }

    @GetMapping("/expired/{pantryId}")
    public ResponseEntity<List<Item>> getExpiredItems(@PathVariable Long pantryId) {
        return ResponseEntity.ok(expiryTrackerService.getExpiredItems(pantryId));
    }

    @PutMapping("/check/{itemId}")
    public ResponseEntity<?> checkAndUpdate(@PathVariable Long itemId) {
        expiryTrackerService.checkAndUpdateStatus(itemId);
        return ResponseEntity.ok("Статус обновлен");
    }

    @PostMapping("/update-all")
    public ResponseEntity<Integer> updateAllExpired() {
        return ResponseEntity.ok(expiryTrackerService.updateAllExpiredStatuses());
    }
}