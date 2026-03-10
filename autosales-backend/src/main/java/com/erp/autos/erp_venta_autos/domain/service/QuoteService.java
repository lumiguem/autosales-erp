package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.dto.*;
import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;

public interface QuoteService {
    QuoteSummaryDTO createQuote(QuoteCreateDTO dto);
    QuoteVersionDTO createVersion(Long quoteId, QuoteVersionCreateDTO dto);
    QuoteSummaryDTO getQuoteById(Long quoteId);
    Page<QuoteSummaryDTO> getPagedQuotes(
            Long leadId,
            Integer customerId,
            Integer carId,
            QuoteStatus status,
            LocalDate from,
            LocalDate to,
            Pageable pageable
    );
    QuoteSummaryDTO updateStatus(Long quoteId, QuoteStatusUpdateDTO dto);
    void acceptQuote(Long quoteId, QuoteAcceptDTO dto);
}
