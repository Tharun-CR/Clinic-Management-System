package com.clinic.controller;

import com.clinic.dto.PrescriptionRequest;
import com.clinic.model.Prescription;
import com.clinic.service.PrescriptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    // Doctor creates prescription
    @PostMapping("/api/doctor/prescriptions")
    public ResponseEntity<Prescription> create(@Valid @RequestBody PrescriptionRequest request) {
        return ResponseEntity.ok(prescriptionService.createPrescription(request));
    }

    @GetMapping("/api/doctor/prescriptions/{appointmentId}")
    public ResponseEntity<Prescription> getByAppointment(@PathVariable Long appointmentId) {
        return ResponseEntity.ok(prescriptionService.getPrescriptionByAppointment(appointmentId));
    }

    // Patient views prescriptions
    @GetMapping("/api/patient/prescriptions")
    public ResponseEntity<List<Prescription>> myPrescriptions() {
        return ResponseEntity.ok(prescriptionService.getMyPrescriptions());
    }
}
