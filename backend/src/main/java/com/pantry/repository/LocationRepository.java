package com.pantry.repository;

import com.pantry.model.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {
    List<Location> findByPantryId(Long pantryId);
    List<Location> findByParentId(Long parentId);
    List<Location> findByPantryIdAndLevel(Long pantryId, Integer level);

    @Query("SELECT COUNT(i) FROM Item i WHERE i.location.id = :locationId")
    int countByLocationId(@Param("locationId") Long locationId);
}