package com.pantry.service;

import com.pantry.model.Pantry;
import com.pantry.model.User;
import com.pantry.repository.PantryRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@AllArgsConstructor
public class PantryService {

    private PantryRepository pantryRepository;
    private UserService userService;

    public List<Pantry> getUserPantries(String username) {
        User user = userService.findByUsername(username);
        return pantryRepository.findByUserId(user.getId());
    }

    public Pantry createPantry(String username, String name, String description) {
        User user = userService.findByUsername(username);
        String normalizedName = name == null ? "" : name.trim();

        if (normalizedName.isEmpty()) {
            throw new RuntimeException("Введите название кладовки");
        }

        Pantry pantry = new Pantry();
        pantry.setName(normalizedName);
        pantry.setDescription(description == null ? null : description.trim());
        pantry.setUser(user);

        return pantryRepository.save(pantry);
    }

    public Pantry getPantry(Long id, String username) {
        Pantry pantry = pantryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pantry not found"));

        if (pantry.getUser() == null || !pantry.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Access denied");
        }
        return pantry;
    }

    @Transactional
    public void deletePantry(Long id, String username) {
        Pantry pantry = getPantry(id, username);
        pantryRepository.delete(pantry);
    }

    public Pantry updatePantry(Long id, String username, String name, String description) {
        Pantry pantry = getPantry(id, username);
        String normalizedName = name == null ? "" : name.trim();
        if (normalizedName.isEmpty()) {
            throw new RuntimeException("Введите название кладовки");
        }
        pantry.setName(normalizedName);
        pantry.setDescription(description == null ? null : description.trim());
        return pantryRepository.save(pantry);
    }
}
