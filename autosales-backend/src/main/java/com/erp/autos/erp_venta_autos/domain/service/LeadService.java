package com.erp.autos.erp_venta_autos.domain.service;

import com.erp.autos.erp_venta_autos.domain.enums.LeadActivityType;
import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.enums.LeadTaskPriority;
import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;
import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.domain.model.Customer;
import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;
import com.erp.autos.erp_venta_autos.domain.model.LeadTask;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface LeadService {
    Lead createLead(Lead lead);
    Page<Lead> getAllLeads(String search, LeadStatus status, String source, Pageable pageable);
    Optional<Lead> getLeadById(Long id);
    List<Lead> getAllLeads();
    Optional<Lead> updateLeadStatus(Long id, LeadStatus status);
    Optional<List<LeadStatusEvent>> getLeadStatusEvents(Long leadId);
    Optional<List<LeadActivity>> getLeadActivities(Long leadId);
    Optional<LeadActivity> createLeadActivity(Long leadId, LeadActivityType type, String comment);
    Optional<List<LeadTask>> getLeadTasks(Long leadId);
    Optional<LeadTask> createLeadTask(Long leadId, String title, LocalDate dueDate, LeadTaskPriority priority);
    Optional<LeadTask> updateLeadTaskDone(Long leadId, Long taskId, Boolean done);
    Optional<Customer> convertLead(Long id);
    boolean deleteLeadTask(Long leadId, Long taskId);
    void deleteLead(Long id);
}
