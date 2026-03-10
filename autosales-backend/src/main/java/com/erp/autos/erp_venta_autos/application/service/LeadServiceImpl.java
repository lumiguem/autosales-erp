package com.erp.autos.erp_venta_autos.application.service;


import com.erp.autos.erp_venta_autos.domain.enums.LeadActivityType;
import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.enums.LeadTaskPriority;
import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;
import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.domain.model.LeadConversion;
import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;
import com.erp.autos.erp_venta_autos.domain.model.LeadTask;
import com.erp.autos.erp_venta_autos.domain.repository.CustomerRepository;
import com.erp.autos.erp_venta_autos.domain.repository.LeadActivityRepository;
import com.erp.autos.erp_venta_autos.domain.repository.LeadConversionRepository;
import com.erp.autos.erp_venta_autos.domain.repository.LeadStatusEventRepository;
import com.erp.autos.erp_venta_autos.domain.repository.LeadTaskRepository;
import com.erp.autos.erp_venta_autos.domain.repository.LeadRepository;
import com.erp.autos.erp_venta_autos.domain.service.LeadService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class LeadServiceImpl implements LeadService {
    private static final Logger log = LoggerFactory.getLogger(LeadServiceImpl.class);

    private final LeadRepository leadRepository;
    private final CustomerRepository customerRepository;
    private final LeadConversionRepository leadConversionRepository;
    private final LeadActivityRepository leadActivityRepository;
    private final LeadTaskRepository leadTaskRepository;
    private final LeadStatusEventRepository leadStatusEventRepository;

    public LeadServiceImpl(
            LeadRepository leadRepository,
            CustomerRepository customerRepository,
            LeadConversionRepository leadConversionRepository,
            LeadActivityRepository leadActivityRepository,
            LeadTaskRepository leadTaskRepository,
            LeadStatusEventRepository leadStatusEventRepository
    ) {
        this.leadRepository = leadRepository;
        this.customerRepository = customerRepository;
        this.leadConversionRepository = leadConversionRepository;
        this.leadActivityRepository = leadActivityRepository;
        this.leadTaskRepository = leadTaskRepository;
        this.leadStatusEventRepository = leadStatusEventRepository;
    }

    @Override
    public Lead createLead(Lead lead) {
        if (lead.getStatus() == null) {
            lead.setStatus(LeadStatus.NEW); //
        }
        return leadRepository.save(lead);
    }

    @Override
    public Page<Lead> getAllLeads(String search, LeadStatus status, String source, Pageable pageable) {
        return leadRepository.findAllFiltered(search, status, source, pageable);
    }

    @Override
    public Optional<Lead> getLeadById(Long id) {
        return leadRepository.findById(id);
    }

    @Override
    public List<Lead> getAllLeads() {
        return leadRepository.findAll();
    }

    @Override
    @Transactional
    public Optional<Lead> updateLeadStatus(Long id, LeadStatus status) {
        return leadRepository.findById(id)
                .map(existing -> convertAndUpdateLeadStatus(existing, status));
    }

    @Override
    @Transactional
    public Optional<Customer> convertLead(Long id) {
        return leadRepository.findById(id)
                .map(existing -> {
                    Customer customer = getOrCreateCustomerFromLead(existing);
                    ensureConversionEntry(existing.getId(), customer.getId());

                    if (existing.getStatus() != LeadStatus.CONVERTED) {
                        LeadStatus previous = existing.getStatus();
                        existing.setStatus(LeadStatus.CONVERTED);
                        leadRepository.save(existing);
                        if (previous != null) {
                            saveLeadStatusEvent(existing.getId(), previous, LeadStatus.CONVERTED);
                        }
                    }

                    return customer;
                });
    }

    @Override
    public Optional<List<LeadStatusEvent>> getLeadStatusEvents(Long leadId) {
        return leadRepository.findById(leadId)
                .map(lead -> leadStatusEventRepository.findByLeadId(leadId));
    }

    @Override
    public Optional<List<LeadActivity>> getLeadActivities(Long leadId) {
        return leadRepository.findById(leadId)
                .map(lead -> leadActivityRepository.findByLeadId(leadId));
    }

    @Override
    public Optional<LeadActivity> createLeadActivity(Long leadId, LeadActivityType type, String comment) {
        return leadRepository.findById(leadId)
                .map(lead -> leadActivityRepository.save(
                        leadId,
                        LeadActivity.builder()
                                .type(type)
                                .comment(comment)
                                .build()
                ));
    }

    @Override
    public Optional<List<LeadTask>> getLeadTasks(Long leadId) {
        return leadRepository.findById(leadId)
                .map(lead -> leadTaskRepository.findByLeadId(leadId));
    }

    @Override
    public Optional<LeadTask> createLeadTask(Long leadId, String title, LocalDate dueDate, LeadTaskPriority priority) {
        return leadRepository.findById(leadId)
                .map(lead -> leadTaskRepository.save(
                        leadId,
                        LeadTask.builder()
                                .title(title)
                                .dueDate(dueDate)
                                .priority(priority == null ? LeadTaskPriority.MEDIUM : priority)
                                .done(false)
                                .build()
                ));
    }

    @Override
    public Optional<LeadTask> updateLeadTaskDone(Long leadId, Long taskId, Boolean done) {
        if (done == null) {
            return Optional.empty();
        }
        return leadTaskRepository.findByIdAndLeadId(taskId, leadId)
                .map(task -> {
                    task.setDone(done);
                    return leadTaskRepository.save(leadId, task);
                });
    }

    @Override
    @Transactional
    public boolean deleteLeadTask(Long leadId, Long taskId) {
        Optional<LeadTask> task = leadTaskRepository.findByIdAndLeadId(taskId, leadId);
        if (task.isEmpty()) {
            return false;
        }
        leadTaskRepository.deleteByIdAndLeadId(taskId, leadId);
        return true;
    }

    @Override
    public void deleteLead(Long id) {
        leadRepository.deleteById(id);
    }

    private Lead convertAndUpdateLeadStatus(Lead existing, LeadStatus targetStatus) {
        if (targetStatus == LeadStatus.CONVERTED) {
            throw new IllegalArgumentException("No se puede convertir el lead manualmente desde el pipeline.");
        }

        LeadStatus previous = existing.getStatus();
        validateStatusTransition(previous, targetStatus);

        existing.setStatus(targetStatus);
        Lead saved = leadRepository.save(existing);
        if (previous != null && previous != targetStatus) {
            saveLeadStatusEvent(existing.getId(), previous, targetStatus);
        }
        return saved;
    }

    private void validateStatusTransition(LeadStatus previous, LeadStatus target) {
        if (previous == LeadStatus.CONVERTED && target != LeadStatus.CONVERTED) {
            throw new IllegalArgumentException("No se puede cambiar el estado de un lead convertido.");
        }
        if (previous != null && target != null && target.ordinal() < previous.ordinal()) {
            throw new IllegalArgumentException("No se puede retroceder el estado del lead.");
        }
    }

    private Customer getOrCreateCustomerFromLead(Lead lead) {
        String dni = clean(lead.getDni());
        String customerDni = dni != null ? dni : "LEAD-" + lead.getId();

        if (dni != null) {
            Optional<Customer> existingCustomer = customerRepository.findByDni(customerDni);
            if (existingCustomer.isPresent()) {
                return existingCustomer.get();
            }
        }

        Customer customer = Customer.builder()
                .name(cleanOrDefault(lead.getName(), "Sin nombre"))
                .lastname(cleanOrDefault(lead.getLastname(), "Sin apellido"))
                .dni(customerDni)
                .phone(clean(lead.getPhone()))
                .email(clean(lead.getEmail()))
                .address(clean(lead.getAddress()))
                .company(cleanOrDefault(lead.getCompany(), "Particular"))
                .build();

        try {
            return customerRepository.save(customer);
        } catch (DataIntegrityViolationException ex) {
            log.warn("Conflicto al crear customer desde lead {} con dni {}. Intentando recuperar existente.", lead.getId(), customerDni);
            return customerRepository.findByDni(customerDni)
                    .orElseThrow(() -> ex);
        }
    }

    private void ensureConversionEntry(Long leadId, Integer customerId) {
        if (leadConversionRepository.findByLeadId(leadId).isPresent()) {
            return;
        }
        try {
            leadConversionRepository.save(
                    LeadConversion.builder()
                            .leadId(leadId)
                            .customerId(customerId)
                            .convertedAt(LocalDateTime.now())
                            .build()
            );
        } catch (DataIntegrityViolationException ex) {
            // Si otra transaccion inserto la conversion en paralelo, se considera consistente.
            if (leadConversionRepository.findByLeadId(leadId).isPresent()) {
                return;
            }
            throw ex;
        }
    }

    private void saveLeadStatusEvent(Long leadId, LeadStatus from, LeadStatus to) {
        leadStatusEventRepository.save(
                leadId,
                LeadStatusEvent.builder()
                        .fromStatus(from)
                        .toStatus(to)
                        .build()
        );
    }

    private String clean(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private String cleanOrDefault(String value, String fallback) {
        String cleaned = clean(value);
        return cleaned == null ? fallback : cleaned;
    }
}

