package com.erp.autos.erp_venta_autos.domain.model;

import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lead {
    private Long id;
    private String name;
    private String lastname;
    private String dni;
    private String phone;
    private String email;
    private String address;
    private String company;
    private String source;
    private LeadStatus status; // nuevo | en_proceso | convertido | descartado
    private LocalDateTime createdAt;

}
