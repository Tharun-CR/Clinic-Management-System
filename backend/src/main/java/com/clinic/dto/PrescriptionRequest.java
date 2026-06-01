package com.clinic.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PrescriptionRequest {
    @NotNull
    private Long appointmentId;
    private String medicines;
    private String notes;
}
