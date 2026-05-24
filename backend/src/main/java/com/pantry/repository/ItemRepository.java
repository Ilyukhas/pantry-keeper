package com.pantry.repository;

import com.pantry.model.Item;
import com.pantry.model.ItemStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long>, JpaSpecificationExecutor<Item> {

    List<Item> findByPantryId(Long pantryId);

    List<Item> findByStatusAndPantryId(ItemStatus status, Long pantryId);

    List<Item> findByExpirationDateBeforeAndStatus(LocalDate date, ItemStatus status);

    List<Item> findByExpirationDateBetweenAndStatus(LocalDate start, LocalDate end, ItemStatus status);

    List<Item> findByCategoryIdAndPantryId(Long categoryId, Long pantryId);

    List<Item> findByLocationIdAndPantryId(Long locationId, Long pantryId);

    @Query("SELECT i FROM Item i WHERE i.pantry.id = :pantryId AND " +
            "(LOWER(i.name) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
            "LOWER(i.description) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Item> searchByText(@Param("pantryId") Long pantryId, @Param("query") String query);

    @Modifying
    @Transactional
    @Query("UPDATE Item i SET i.status = com.pantry.model.ItemStatus.EXPIRED WHERE i.expirationDate < CURRENT_DATE AND i.status = com.pantry.model.ItemStatus.ACTIVE")
    int updateExpiredStatus();

    @Modifying
    @Transactional
    @Query("DELETE FROM Item i WHERE i.id IN :ids AND i.pantry.id = :pantryId")
    int deleteBatchByIds(@Param("ids") List<Long> ids, @Param("pantryId") Long pantryId);
}