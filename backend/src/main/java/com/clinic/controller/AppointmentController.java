package com.clinic.controller;

import com.clinic.dto.AppointmentRequest;
import com.clinic.model.Appointment;
import com.clinic.model.Doctor;
import com.clinic.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    // Patient endpoints
    @PostMapping("/api/patient/appointments")
    public ResponseEntity<Appointment> book(@Valid @RequestBody AppointmentRequest request) {
        return ResponseEntity.ok(appointmentService.bookAppointment(request));
    }

    @GetMapping("/api/patient/appointments")
    public ResponseEntity<List<Appointment>> myAppointments() {
        return ResponseEntity.ok(appointmentService.getMyAppointments());
    }

    @PatchMapping("/api/patient/appointments/{id}/cancel")
    public ResponseEntity<Appointment> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.cancelAppointment(id));
    }

    @GetMapping("/api/patient/doctors")
    public ResponseEntity<List<Doctor>> getDoctors() {
        return ResponseEntity.ok(appointmentService.getAllDoctors());
    }

    // Doctor endpoints
    @GetMapping("/api/doctor/appointments")
    public ResponseEntity<List<Appointment>> doctorAppointments() {
        return ResponseEntity.ok(appointmentService.getDoctorAppointments());
    }

    @PatchMapping("/api/doctor/appointments/{id}/status")
    public ResponseEntity<Appointment> updateStatus(@PathVariable Long id,
                                                     @RequestParam String status) {
        return ResponseEntity.ok(appointmentService.updateStatus(id, status));
    }

    // Admin endpoint
    @GetMapping("/api/admin/appointments")
    public ResponseEntity<List<Appointment>> allAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }
}
