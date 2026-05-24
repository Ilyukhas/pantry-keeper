package com.pantry.controller;

import com.pantry.dto.LocationRequest;
import com.pantry.model.Location;
import com.pantry.service.LocationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/locations")
public class LocationController {

    private LocationService locationService;

    // Конструктор для внедрения зависимости
    public LocationController(LocationService locationService) {
        this.locationService = locationService;
    }

    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/pantry/{pantryId}")
    public ResponseEntity<List<Location>> getLocations(@PathVariable Long pantryId) {
        return ResponseEntity.ok(locationService.getLocationsByPantry(pantryId, getCurrentUsername()));
    }

    @GetMapping("/children/{parentId}")
    public ResponseEntity<List<Location>> getChildren(@PathVariable Long parentId) {
        return ResponseEntity.ok(locationService.getChildren(parentId, getCurrentUsername()));
    }

    @PostMapping("/pantry/{pantryId}")
    public ResponseEntity<?> createLocation(@PathVariable Long pantryId, @RequestBody LocationRequest request) {
        try {
            String name = request.getName();
            Long parentId = request.getParentId();

            Location location = locationService.createLocation(
                    pantryId,
                    getCurrentUsername(),
                    name,
                    parentId
            );
            return ResponseEntity.ok(location);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> renameLocation(@PathVariable Long id, @RequestParam String name) {
        try {
            locationService.renameLocation(id, getCurrentUsername(), name);
            return ResponseEntity.ok("Местоположение переименовано");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteLocation(@PathVariable Long id) {
        try {
            locationService.deleteLocation(id, getCurrentUsername());
            return ResponseEntity.ok("Местоположение удалено");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/available/pantry/{pantryId}")
    public ResponseEntity<List<Location>> getAvailable(@PathVariable Long pantryId) {
        return ResponseEntity.ok(locationService.getAvailableLocations(pantryId, getCurrentUsername()));
    }
}