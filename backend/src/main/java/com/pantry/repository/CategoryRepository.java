package com.pantry.repository;

import com.pantry.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByPantryId(Long pantryId);
    Optional<Category> findByIdAndPantryId(Long id, Long pantryId);
    boolean existsByNameAndPantryId(String name, Long pantryId);
}