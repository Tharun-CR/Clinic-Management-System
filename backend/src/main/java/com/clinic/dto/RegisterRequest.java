package com.clinic.dto;

import com.clinic.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank
    private String name;

    @Email
    @NotBlank
    private String email;

    @NotBlank
    private String password;

    @NotNull
    private User.Role role;

    // Patient fields (optional)
    private Integer age;
    private String bloodGroup;
    private String contact;

    // Doctor fields (optional)
    private String specialization;
    private Integer experience;
    private String availableSlots;
}
