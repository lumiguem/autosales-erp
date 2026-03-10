package com.erp.autos.erp_venta_autos.application.service;

import com.erp.autos.erp_venta_autos.domain.dto.*;
import com.erp.autos.erp_venta_autos.domain.enums.CarStatus;
import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.enums.QuoteStatus;
import com.erp.autos.erp_venta_autos.domain.service.LeadService;
import com.erp.autos.erp_venta_autos.domain.service.QuoteService;
import com.erp.autos.erp_venta_autos.domain.service.SaleService;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.entity.*;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.jpa.*;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.entity.UsuarioEntity;
import com.erp.autos.erp_venta_autos.infrastructure.persistence.security.jpa.UsuarioRepositoryJpa;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class QuoteServiceImpl implements QuoteService {

    private final JpaQuoteRepository jpaQuoteRepository;
    private final JpaQuoteVersionRepository jpaQuoteVersionRepository;
    private final JpaQuoteItemRepository jpaQuoteItemRepository;
    private final JpaLeadRepository jpaLeadRepository;
    private final JpaCarRepository jpaCarRepository;
    private final JpaCustomerRepository jpaCustomerRepository;
    private final UsuarioRepositoryJpa usuarioRepositoryJpa;
    private final LeadService leadService;
    private final SaleService saleService;

    @Override
    @Transactional
    public QuoteSummaryDTO createQuote(QuoteCreateDTO dto) {
        validateCreateInput(dto);

        LeadEntity lead = jpaLeadRepository.findById(dto.getLeadId())
                .orElseThrow(() -> new NoSuchElementException("Lead no encontrado"));

        if (!isLeadAllowedForQuoteCreation(lead.getStatus())) {
            throw new IllegalStateException("Solo se puede cotizar leads en CONTACTED o QUALIFIED");
        }

        CarEntity car = jpaCarRepository.findById(dto.getCarId())
                .orElseThrow(() -> new NoSuchElementException("Vehiculo no encontrado"));

        if (car.getStatus() != CarStatus.DISPONIBLE) {
            throw new IllegalStateException("El vehiculo debe estar DISPONIBLE para cotizar");
        }

        CustomerEntity customer = resolveCustomer(dto.getCustomerId());
        UsuarioEntity createdBy = resolveUsuario(dto.getCreatedBy());

        LocalDateTime now = LocalDateTime.now();
        QuoteEntity quote = QuoteEntity.builder()
                .lead(lead)
                .customer(customer)
                .car(car)
                .status(QuoteStatus.DRAFT)
                .versionCurrent(1)
                .validUntil(dto.getValidUntil())
                .createdBy(createdBy)
                .createdAt(now)
                .updatedAt(now)
                .build();

        QuoteEntity savedQuote = jpaQuoteRepository.save(quote);

        QuoteVersionEntity firstVersion = QuoteVersionEntity.builder()
                .quote(savedQuote)
                .version(1)
                .subtotal(orZero(dto.getSubtotal()))
                .discountAmount(orZero(dto.getDiscountAmount()))
                .taxAmount(orZero(dto.getTaxAmount()))
                .feesAmount(orZero(dto.getFeesAmount()))
                .totalAmount(orZero(dto.getTotalAmount()))
                .notes(dto.getNotes())
                .createdBy(createdBy)
                .createdAt(now)
                .build();

        QuoteVersionEntity savedVersion = jpaQuoteVersionRepository.save(firstVersion);
        List<QuoteVersionEntity> versions = List.of(savedVersion);
        return toSummary(savedQuote, versions, true);
    }

    @Override
    @Transactional
    public QuoteVersionDTO createVersion(Long quoteId, QuoteVersionCreateDTO dto) {
        if (dto == null) {
            throw new IllegalArgumentException("Payload de version requerido");
        }

        QuoteEntity quote = jpaQuoteRepository.findById(quoteId)
                .orElseThrow(() -> new NoSuchElementException("Cotizacion no encontrada"));

        if (quote.getStatus() == QuoteStatus.ACCEPTED || quote.getStatus() == QuoteStatus.CANCELLED || quote.getStatus() == QuoteStatus.EXPIRED) {
            throw new IllegalStateException("La cotizacion no admite nuevas versiones en estado " + quote.getStatus());
        }

        UsuarioEntity createdBy = resolveUsuario(dto.getCreatedBy());
        int nextVersion = jpaQuoteVersionRepository.findTopByQuote_IdOrderByVersionDesc(quoteId)
                .map(v -> v.getVersion() + 1)
                .orElse(quote.getVersionCurrent() + 1);

        QuoteVersionEntity version = QuoteVersionEntity.builder()
                .quote(quote)
                .version(nextVersion)
                .subtotal(orZero(dto.getSubtotal()))
                .discountAmount(orZero(dto.getDiscountAmount()))
                .taxAmount(orZero(dto.getTaxAmount()))
                .feesAmount(orZero(dto.getFeesAmount()))
                .totalAmount(orZero(dto.getTotalAmount()))
                .notes(dto.getNotes())
                .createdBy(createdBy)
                .createdAt(LocalDateTime.now())
                .build();

        QuoteVersionEntity savedVersion = jpaQuoteVersionRepository.save(version);
        List<QuoteItemEntity> savedItems = saveVersionItems(savedVersion, dto.getItems());

        quote.setVersionCurrent(nextVersion);
        quote.setUpdatedAt(LocalDateTime.now());
        jpaQuoteRepository.save(quote);

        return toVersion(savedVersion, savedItems);
    }

    @Override
    @Transactional(readOnly = true)
    public QuoteSummaryDTO getQuoteById(Long quoteId) {
        QuoteEntity quote = jpaQuoteRepository.findById(quoteId)
                .orElseThrow(() -> new NoSuchElementException("Cotizacion no encontrada"));

        List<QuoteVersionEntity> versions = jpaQuoteVersionRepository.findByQuote_IdOrderByVersionDesc(quoteId);
        return toSummary(quote, versions, true);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<QuoteSummaryDTO> getPagedQuotes(
            Long leadId,
            Integer customerId,
            Integer carId,
            QuoteStatus status,
            LocalDate from,
            LocalDate to,
            Pageable pageable
    ) {
        LocalDateTime fromDateTime = from == null ? null : from.atStartOfDay();
        LocalDateTime toDateTime = to == null ? null : to.atTime(23, 59, 59);

        return jpaQuoteRepository
                .findAllFiltered(leadId, customerId, carId, status, fromDateTime, toDateTime, pageable)
                .map(quote -> toSummary(quote, null, false));
    }

    @Override
    @Transactional
    public QuoteSummaryDTO updateStatus(Long quoteId, QuoteStatusUpdateDTO dto) {
        if (dto == null || dto.getStatus() == null) {
            throw new IllegalArgumentException("Estado de cotizacion requerido");
        }

        if (dto.getStatus() == QuoteStatus.ACCEPTED) {
            throw new IllegalStateException("Usa /accept para aceptar una cotizacion");
        }

        QuoteEntity quote = jpaQuoteRepository.findById(quoteId)
                .orElseThrow(() -> new NoSuchElementException("Cotizacion no encontrada"));

        validateStatusTransition(quote.getStatus(), dto.getStatus());
        quote.setStatus(dto.getStatus());
        quote.setUpdatedAt(LocalDateTime.now());
        jpaQuoteRepository.save(quote);

        return toSummary(quote, null, true);
    }

    @Override
    @Transactional
    public void acceptQuote(Long quoteId, QuoteAcceptDTO dto) {
        if (dto == null) {
            throw new IllegalArgumentException("Payload de aceptacion requerido");
        }

        QuoteEntity quote = jpaQuoteRepository.findById(quoteId)
                .orElseThrow(() -> new NoSuchElementException("Cotizacion no encontrada"));

        if (quote.getStatus() != QuoteStatus.SENT) {
            throw new IllegalStateException("Solo se pueden aceptar cotizaciones en estado SENT");
        }

        QuoteVersionEntity currentVersion = jpaQuoteVersionRepository.findTopByQuote_IdOrderByVersionDesc(quoteId)
                .orElseThrow(() -> new IllegalStateException("La cotizacion no tiene versiones"));

        if (quote.getCar().getStatus() != CarStatus.DISPONIBLE) {
            throw new IllegalStateException("El vehiculo ya no esta disponible para cerrar la venta");
        }

        Integer customerId = leadService.convertLead(quote.getLead().getId())
                .map(customer -> customer.getId())
                .orElseThrow(() -> new NoSuchElementException("Lead no encontrado"));
        CustomerEntity customer = jpaCustomerRepository.findById(customerId)
                .orElseThrow(() -> new NoSuchElementException("Cliente no encontrado"));
        quote.setCustomer(customer);

        if (dto.getUsuarioId() == null) {
            throw new IllegalArgumentException("Se requiere usuarioId para registrar la venta");
        }
        if (!usuarioRepositoryJpa.existsById(dto.getUsuarioId().longValue())) {
            throw new NoSuchElementException("Usuario no encontrado");
        }

        SaleCreateDTO saleCreateDTO = SaleCreateDTO.builder()
                .saleDate(dto.getSaleDate() == null ? LocalDateTime.now() : dto.getSaleDate())
                .totalPrice(currentVersion.getTotalAmount())
                .quoteId(quote.getId())
                .carId(quote.getCar().getId())
                .customerId(customerId)
                .usuarioId(dto.getUsuarioId())
                .build();

        saleService.createSale(saleCreateDTO);

        quote.setStatus(QuoteStatus.ACCEPTED);
        quote.setUpdatedAt(LocalDateTime.now());
        jpaQuoteRepository.save(quote);
    }

    private void validateCreateInput(QuoteCreateDTO dto) {
        if (dto == null) {
            throw new IllegalArgumentException("Payload de cotizacion requerido");
        }
        if (dto.getLeadId() == null) {
            throw new IllegalArgumentException("leadId es obligatorio");
        }
        if (dto.getCarId() == null) {
            throw new IllegalArgumentException("carId es obligatorio");
        }
    }

    private boolean isLeadAllowedForQuoteCreation(LeadStatus status) {
        return status == LeadStatus.CONTACTED || status == LeadStatus.QUALIFIED;
    }

    private CustomerEntity resolveCustomer(Integer customerId) {
        if (customerId == null) return null;
        return jpaCustomerRepository.findById(customerId)
                .orElseThrow(() -> new NoSuchElementException("Cliente no encontrado"));
    }

    private UsuarioEntity resolveUsuario(Long userId) {
        Long resolvedId = userId != null ? userId : resolveAuthenticatedUserId();
        return usuarioRepositoryJpa.findById(resolvedId)
                .orElseThrow(() -> new NoSuchElementException("Usuario no encontrado"));
    }

    private Long resolveAuthenticatedUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            String username = authentication.getName();
            if (username != null && !"anonymousUser".equalsIgnoreCase(username)) {
                Optional<UsuarioEntity> user = usuarioRepositoryJpa.usuarioPorUsername(username);
                if (user.isPresent()) {
                    return user.get().getId();
                }
            }
        }

        return usuarioRepositoryJpa.findAll().stream()
                .findFirst()
                .map(UsuarioEntity::getId)
                .orElseThrow(() -> new IllegalStateException("No hay usuarios disponibles para registrar la cotizacion"));
    }

    private void validateStatusTransition(QuoteStatus from, QuoteStatus to) {
        if (from == to) return;

        if (from == QuoteStatus.ACCEPTED || from == QuoteStatus.CANCELLED || from == QuoteStatus.EXPIRED) {
            throw new IllegalStateException("No se puede cambiar una cotizacion en estado terminal");
        }

        if (from == QuoteStatus.DRAFT && to == QuoteStatus.REJECTED) {
            throw new IllegalStateException("No se puede rechazar una cotizacion en DRAFT");
        }

        if (from == QuoteStatus.SENT && to == QuoteStatus.DRAFT) {
            throw new IllegalStateException("No se puede regresar de SENT a DRAFT");
        }
    }

    private BigDecimal orZero(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    private List<QuoteItemEntity> saveVersionItems(QuoteVersionEntity version, List<QuoteItemDTO> items) {
        if (items == null || items.isEmpty()) {
            return List.of();
        }

        List<QuoteItemEntity> entities = new ArrayList<>();
        for (QuoteItemDTO item : items) {
            if (item.getItemType() == null || item.getDescription() == null || item.getDescription().isBlank()) {
                throw new IllegalArgumentException("Cada item requiere itemType y description");
            }

            QuoteItemEntity entity = QuoteItemEntity.builder()
                    .quoteVersion(version)
                    .itemType(item.getItemType())
                    .description(item.getDescription().trim())
                    .quantity(orZero(item.getQuantity()))
                    .unitPrice(orZero(item.getUnitPrice()))
                    .lineTotal(orZero(item.getLineTotal()))
                    .build();
            entities.add(entity);
        }

        return jpaQuoteItemRepository.saveAll(entities);
    }

    private QuoteSummaryDTO toSummary(QuoteEntity quote, List<QuoteVersionEntity> maybeVersions, boolean includeVersions) {
        List<QuoteVersionEntity> versions;
        QuoteVersionEntity currentVersion;

        if (includeVersions) {
            versions = maybeVersions != null
                    ? maybeVersions
                    : jpaQuoteVersionRepository.findByQuote_IdOrderByVersionDesc(quote.getId());
            currentVersion = versions.isEmpty() ? null : versions.get(0);
        } else {
            versions = List.of();
            currentVersion = jpaQuoteVersionRepository.findTopByQuote_IdOrderByVersionDesc(quote.getId()).orElse(null);
        }

        List<QuoteVersionDTO> versionDTOs = includeVersions
                ? versions.stream().map(v -> toVersion(v, null)).toList()
                : List.of();

        return QuoteSummaryDTO.builder()
                .id(quote.getId())
                .leadId(quote.getLead().getId())
                .leadName(quote.getLead().getName())
                .leadLastname(quote.getLead().getLastname())
                .customerId(quote.getCustomer() != null ? quote.getCustomer().getId() : null)
                .carId(quote.getCar().getId())
                .carBrandName(quote.getCar().getBrand() != null ? quote.getCar().getBrand().getName() : null)
                .carModel(quote.getCar().getModel())
                .carYear(quote.getCar().getYear())
                .status(quote.getStatus())
                .versionCurrent(quote.getVersionCurrent())
                .validUntil(quote.getValidUntil())
                .createdAt(quote.getCreatedAt())
                .updatedAt(quote.getUpdatedAt())
                .subtotal(currentVersion != null ? currentVersion.getSubtotal() : BigDecimal.ZERO)
                .discountAmount(currentVersion != null ? currentVersion.getDiscountAmount() : BigDecimal.ZERO)
                .taxAmount(currentVersion != null ? currentVersion.getTaxAmount() : BigDecimal.ZERO)
                .feesAmount(currentVersion != null ? currentVersion.getFeesAmount() : BigDecimal.ZERO)
                .totalAmount(currentVersion != null ? currentVersion.getTotalAmount() : BigDecimal.ZERO)
                .versions(versionDTOs)
                .build();
    }

    private QuoteVersionDTO toVersion(QuoteVersionEntity version, List<QuoteItemEntity> maybeItems) {
        List<QuoteItemEntity> items = maybeItems != null
                ? maybeItems
                : jpaQuoteItemRepository.findByQuoteVersion_Id(version.getId());

        return QuoteVersionDTO.builder()
                .id(version.getId())
                .version(version.getVersion())
                .subtotal(version.getSubtotal())
                .discountAmount(version.getDiscountAmount())
                .taxAmount(version.getTaxAmount())
                .feesAmount(version.getFeesAmount())
                .totalAmount(version.getTotalAmount())
                .notes(version.getNotes())
                .createdBy(version.getCreatedBy().getId().intValue())
                .createdAt(version.getCreatedAt())
                .items(items.stream()
                        .map(item -> QuoteItemDTO.builder()
                                .id(item.getId())
                                .itemType(item.getItemType())
                                .description(item.getDescription())
                                .quantity(item.getQuantity())
                                .unitPrice(item.getUnitPrice())
                                .lineTotal(item.getLineTotal())
                                .build())
                        .toList())
                .build();
    }
}
