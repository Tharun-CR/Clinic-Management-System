package com.clinic.controller;

import com.clinic.model.Invoice;
import com.clinic.service.InvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class InvoiceController {

    private final InvoiceService invoiceService;

    // Patient views their invoices
    @GetMapping("/api/patient/invoices")
    public ResponseEntity<List<Invoice>> myInvoices() {
        return ResponseEntity.ok(invoiceService.getMyInvoices());
    }

    // Admin views all invoices
    @GetMapping("/api/admin/invoices")
    public ResponseEntity<List<Invoice>> allInvoices() {
        return ResponseEntity.ok(invoiceService.getAllInvoices());
    }

    @PatchMapping("/api/admin/invoices/{id}/pay")
    public ResponseEntity<Invoice> markPaid(@PathVariable Long id) {
        return ResponseEntity.ok(invoiceService.markAsPaid(id));
    }
}
