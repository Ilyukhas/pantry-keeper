package com.pantry.dto;

public class AuthResponse {
    private String message;
    private boolean success;

    // Конструктор по умолчанию
    public AuthResponse() {
    }

    // Конструктор с полями
    public AuthResponse(String message, boolean success) {
        this.message = message;
        this.success = success;
    }

    // Геттер для message
    public String getMessage() {
        return message;
    }

    // Геттер для success
    public boolean isSuccess() {
        return success;
    }

    // Сеттер для message
    public void setMessage(String message) {
        this.message = message;
    }

    // Сеттер для success
    public void setSuccess(boolean success) {
        this.success = success;
    }
}