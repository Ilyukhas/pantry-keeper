package com.pantry.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class AuthRequest {
    @NotBlank(message = "{auth.username.notblank}")
    @Size(min = 3, max = 50, message = "{auth.username.size}")
    private String username;

    @NotBlank(message = "{auth.email.notblank}")
    @Email(message = "{auth.email.invalid}")
    private String email;

    @NotBlank(message = "{auth.password.notblank}")
    @Size(min = 4, max = 100, message = "{auth.password.size}")
    private String password;

    // Конструктор по умолчанию
    public AuthRequest() {
    }

    // Конструктор со всеми полями
    public AuthRequest(String username, String email, String password) {
        this.username = username;
        this.email = email;
        this.password = password;
    }

    // Геттер для username
    public String getUsername() {
        return username;
    }

    // Геттер для email
    public String getEmail() {
        return email;
    }

    // Геттер для password
    public String getPassword() {
        return password;
    }

    // Сеттер для username
    public void setUsername(String username) {
        this.username = username;
    }

    // Сеттер для email
    public void setEmail(String email) {
        this.email = email;
    }

    // Сеттер для password
    public void setPassword(String password) {
        this.password = password;
    }
}