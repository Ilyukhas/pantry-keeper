package com.pantry.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SearchFilter {
    private String query;
    private Long categoryId;
    private Long locationId;
    private ItemStatus status;
    private Long pantryId;
    private Integer daysToExpire;

    // Геттеры
    public String getQuery() { return query; }
    public Long getCategoryId() { return categoryId; }
    public Long getLocationId() { return locationId; }
    public ItemStatus getStatus() { return status; }
    public Long getPantryId() { return pantryId; }
    public Integer getDaysToExpire() { return daysToExpire; }

    // Сеттеры
    public void setQuery(String query) { this.query = query; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public void setLocationId(Long locationId) { this.locationId = locationId; }
    public void setStatus(ItemStatus status) { this.status = status; }
    public void setPantryId(Long pantryId) { this.pantryId = pantryId; }
    public void setDaysToExpire(Integer daysToExpire) { this.daysToExpire = daysToExpire; }
}