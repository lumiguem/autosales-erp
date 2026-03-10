package com.erp.autos.erp_venta_autos.domain.dto;

import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteSummaryDTO {
    private Long id;
    private Long leadId;
    private String leadName;
    private String leadLastname;
    private Integer customerId;
    private Integer carId;
    private String carBrandName;
    private String carModel;
    private Integer carYear;
    private QuoteStatus status;
    private Integer versionCurrent;
    private LocalDateTime validUntil;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Snapshot de la version vigente
    private BigDecimal subtotal;
    private BigDecimal discountAmount;
    private BigDecimal taxAmount;
    private BigDecimal feesAmount;
    private BigDecimal totalAmount;

    private List<QuoteVersionDTO> versions;
}
