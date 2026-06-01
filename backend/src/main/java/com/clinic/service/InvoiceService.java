package com.clinic.service;

import com.clinic.model.Appointment;
import com.clinic.model.Invoice;
import com.clinic.model.User;
import com.clinic.repository.InvoiceRepository;
import com.clinic.repository.PatientRepository;
import com.clinic.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final PatientRepository patientRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow();
    }

    @Transactional
    public Invoice generateInvoice(Appointment appointment) {
        // Check if already generated
        if (invoiceRepository.findByAppointmentId(appointment.getId()).isPresent()) {
            return invoiceRepository.findByAppointmentId(appointment.getId()).get();
        }

        Invoice invoice = Invoice.builder()
                .appointment(appointment)
                .amount(500.0) // Default consultation fee
                .status(Invoice.Status.PENDING)
                .build();

        return invoiceRepository.save(invoice);
    }

    public List<Invoice> getMyInvoices() {
        User currentUser = getCurrentUser();
        var patient = patientRepository.findByUser(currentUser)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        return invoiceRepository.findByPatientId(patient.getId());
    }

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    @Transactional
    public Invoice markAsPaid(Long invoiceId) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));
        invoice.setStatus(Invoice.Status.PAID);
        return invoiceRepository.save(invoice);
    }

    public Double getTotalRevenue() {
        return invoiceRepository.getTotalRevenue();
    }
}
