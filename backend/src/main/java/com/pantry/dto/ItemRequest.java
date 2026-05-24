package com.pantry.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public class ItemRequest {

    @NotBlank(message = "{item.name.notblank}")
    @Size(max = 100, message = "{item.name.size}")
    private String name;

    @Size(max = 500, message = "{item.description.size}")
    private String description;

    private LocalDate expirationDate;
    private Long categoryId;
    private Long locationId;

    // Конструктор по умолчанию
    public ItemRequest() {}

    // Геттеры
    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public LocalDate getExpirationDate() {
        return expirationDate;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public Long getLocationId() {
        return locationId;
    }

    // Сеттеры
    public void setName(String name) {
        this.name = name;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setExpirationDate(LocalDate expirationDate) {
        this.expirationDate = expirationDate;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public void setLocationId(Long locationId) {
        this.locationId = locationId;
    }
}