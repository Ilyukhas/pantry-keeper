package com.pantry.service;

import com.pantry.model.Location;
import com.pantry.model.Pantry;
import com.pantry.repository.LocationRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@AllArgsConstructor
public class LocationService {

    private LocationRepository locationRepository;
    private PantryService pantryService;

    public List<Location> getLocationsByPantry(Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        return locationRepository.findByPantryId(pantryId);
    }

    public List<Location> getChildren(Long parentId, String username) {
        Location parent = locationRepository.findById(parentId)
                .orElseThrow(() -> new RuntimeException("Location not found"));
        pantryService.getPantry(parent.getPantry().getId(), username);
        return locationRepository.findByParentId(parentId);
    }

    public Location getLocationById(Long locationId) {
        return locationRepository.findById(locationId)
                .orElseThrow(() -> new RuntimeException("Location not found with id: " + locationId));
    }

    public Location createLocation(Long pantryId, String username, String name, Long parentId) {
        Pantry pantry = pantryService.getPantry(pantryId, username);
        String normalizedName = name == null ? "" : name.trim();

        if (normalizedName.isEmpty()) {
            throw new RuntimeException("Введите название местоположения");
        }

        Location location = new Location();
        location.setName(normalizedName);
        location.setPantry(pantry);

        if (parentId != null) {
            Location parent = locationRepository.findById(parentId)
                    .orElseThrow(() -> new RuntimeException("Parent location not found"));
            if (parent.getPantry() == null || !parent.getPantry().getId().equals(pantryId)) {
                throw new RuntimeException("Родительское местоположение не принадлежит выбранной кладовке");
            }
            location.setParent(parent);
            location.setLevel(parent.getLevel() + 1);
        } else {
            location.setLevel(1);
        }

        return locationRepository.save(location);
    }

    public void renameLocation(Long id, String username, String newName) {
        Location location = locationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Location not found"));
        pantryService.getPantry(location.getPantry().getId(), username);

        String normalizedName = newName == null ? "" : newName.trim();
        if (normalizedName.isEmpty()) {
            throw new RuntimeException("Название местоположения не может быть пустым");
        }

        location.setName(normalizedName);
        locationRepository.save(location);
    }

    @Transactional
    public void deleteLocation(Long id, String username) {
        Location location = locationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Location not found"));
        pantryService.getPantry(location.getPantry().getId(), username);

        int itemCount = locationRepository.countByLocationId(id);
        if (itemCount > 0) {
            throw new RuntimeException("Нельзя удалить местоположение с предметами. Сначала переместите предметы.");
        }
        locationRepository.delete(location);
    }

    public List<Location> getAvailableLocations(Long pantryId, String username) {
        pantryService.getPantry(pantryId, username);
        return locationRepository.findByPantryId(pantryId);
    }
}
