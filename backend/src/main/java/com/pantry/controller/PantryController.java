package com.pantry.controller;

import com.pantry.dto.PantryRequest;
import com.pantry.model.Pantry;
import com.pantry.service.PantryService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pantries")
@AllArgsConstructor
public class PantryController {

    private PantryService pantryService;

    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<Pantry>> getUserPantries() {
        return ResponseEntity.ok(pantryService.getUserPantries(getCurrentUsername()));
    }

    @PostMapping
    public ResponseEntity<?> createPantry(@RequestBody PantryRequest request) {
        try {
            Pantry pantry = pantryService.createPantry(
                    getCurrentUsername(),
                    request.getName(),
                    request.getDescription()
            );
            return ResponseEntity.ok(pantry);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Pantry> getPantry(@PathVariable Long id) {
        return ResponseEntity.ok(pantryService.getPantry(id, getCurrentUsername()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pantry> updatePantry(@PathVariable Long id, @RequestBody PantryRequest request) {
        return ResponseEntity.ok(pantryService.updatePantry(
                id, getCurrentUsername(), request.getName(), request.getDescription()
        ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePantry(@PathVariable Long id) {
        try {
            pantryService.deletePantry(id, getCurrentUsername());
            return ResponseEntity.ok("Кладовка удалена");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}