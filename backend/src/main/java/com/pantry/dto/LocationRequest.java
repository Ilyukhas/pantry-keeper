package com.pantry.dto;

public class LocationRequest {
    private String name;
    private Long parentId;

    // Конструктор по умолчанию
    public LocationRequest() {
    }

    // Конструктор со всеми полями
    public LocationRequest(String name, Long parentId) {
        this.name = name;
        this.parentId = parentId;
    }

    // Геттер для name
    public String getName() {
        return name;
    }

    // Геттер для parentId
    public Long getParentId() {
        return parentId;
    }

    // Сеттер для name
    public void setName(String name) {
        this.name = name;
    }

    // Сеттер для parentId
    public void setParentId(Long parentId) {
        this.parentId = parentId;
    }
}