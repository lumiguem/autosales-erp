package com.erp.autos.erp_venta_autos.presentation.controller;

import com.erp.autos.erp_venta_autos.domain.dto.*;
import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import com.erp.autos.erp_venta_autos.domain.service.QuoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/quotes")
@RequiredArgsConstructor
public class QuoteController {

    private final QuoteService quoteService;

    @PostMapping
    public ResponseEntity<QuoteSummaryDTO> createQuote(@RequestBody QuoteCreateDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(quoteService.createQuote(dto));
    }

    @PostMapping("/{id}/versions")
    public ResponseEntity<QuoteVersionDTO> createVersion(
            @PathVariable Long id,
            @RequestBody QuoteVersionCreateDTO dto
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(quoteService.createVersion(id, dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuoteSummaryDTO> getQuoteById(@PathVariable Long id) {
        return ResponseEntity.ok(quoteService.getQuoteById(id));
    }

    @GetMapping("/paged")
    public ResponseEntity<Page<QuoteSummaryDTO>> getPagedQuotes(
            @RequestParam(required = false) Long leadId,
            @RequestParam(required = false) Integer customerId,
            @RequestParam(required = false) Integer carId,
            @RequestParam(required = false) QuoteStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            Pageable pageable
    ) {
        return ResponseEntity.ok(quoteService.getPagedQuotes(leadId, customerId, carId, status, from, to, pageable));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<QuoteSummaryDTO> updateStatus(
            @PathVariable Long id,
            @RequestBody QuoteStatusUpdateDTO dto
    ) {
        return ResponseEntity.ok(quoteService.updateStatus(id, dto));
    }

    @PostMapping("/{id}/accept")
    public ResponseEntity<Void> acceptQuote(
            @PathVariable Long id,
            @RequestBody QuoteAcceptDTO dto
    ) {
        quoteService.acceptQuote(id, dto);
        return ResponseEntity.ok().build();
    }
}
