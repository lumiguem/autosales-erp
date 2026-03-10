package com.erp.autos.erp_venta_autos.domain.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuoteAcceptDTO {
    private LocalDateTime saleDate;
    private Integer customerId;
    private Integer usuarioId;
}
