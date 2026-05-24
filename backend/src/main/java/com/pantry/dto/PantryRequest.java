package com.pantry.dto;

public class PantryRequest {
    private String name;
    private String description;

    // Конструктор по умолчанию
    public PantryRequest() {}

    // Конструктор с полями
    public PantryRequest(String name, String description) {
        this.name = name;
        this.description = description;
    }

    // Геттеры
    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    // Сеттеры
    public void setName(String name) {
        this.name = name;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}