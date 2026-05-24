package com.pantry.dto;

public class CategoryRequest {
    private String name;

    // Конструктор по умолчанию
    public CategoryRequest() {
    }

    // Конструктор с полем
    public CategoryRequest(String name) {
        this.name = name;
    }

    // Геттер для name
    public String getName() {
        return name;
    }

    // Сеттер для name
    public void setName(String name) {
        this.name = name;
    }
}