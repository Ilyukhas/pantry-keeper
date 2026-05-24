package com.pantry.repository;

import com.pantry.model.RemovalEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ItemEventRepository extends JpaRepository<RemovalEvent, Long> {
    List<RemovalEvent> findByItemId(Long itemId);
    List<RemovalEvent> findByItemPantryId(Long pantryId);
}