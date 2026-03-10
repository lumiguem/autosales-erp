package com.erp.autos.erp_venta_autos.presentation.controller;

import com.erp.autos.erp_venta_autos.domain.model.Lead;
import com.erp.autos.erp_venta_autos.domain.model.LeadActivity;
import com.erp.autos.erp_venta_autos.domain.model.LeadStatusEvent;
import com.erp.autos.erp_venta_autos.domain.model.LeadTask;
import com.erp.autos.erp_venta_autos.domain.enums.LeadStatus;
import com.erp.autos.erp_venta_autos.domain.service.LeadService;
import com.erp.autos.erp_venta_autos.presentation.controller.request.LeadActivityCreateRequest;
import com.erp.autos.erp_venta_autos.presentation.controller.request.LeadStatusUpdateRequest;
import com.erp.autos.erp_venta_autos.presentation.controller.request.LeadTaskCreateRequest;
import com.erp.autos.erp_venta_autos.presentation.controller.request.LeadTaskUpdateRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<Lead> createLead(@RequestBody Lead lead) {
        return ResponseEntity.ok(leadService.createLead(lead));
    }

    @GetMapping("/paged")
    public ResponseEntity<Page<Lead>> getAllLeadsPaged(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) LeadStatus status,
            @RequestParam(required = false) String source,
            Pageable pageable
    ) {
        return ResponseEntity.ok(leadService.getAllLeads(search, status, source, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Lead> getLeadById(@PathVariable Long id) {
        return leadService.getLeadById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<Lead>> getAllLeads() {
        return ResponseEntity.ok(leadService.getAllLeads());
    }

    @GetMapping("/{id}/activities")
    public ResponseEntity<List<LeadActivity>> getLeadActivities(@PathVariable Long id) {
        return leadService.getLeadActivities(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/activities")
    public ResponseEntity<LeadActivity> createLeadActivity(
            @PathVariable Long id,
            @RequestBody LeadActivityCreateRequest request
    ) {
        if (request == null || request.getType() == null || request.getComment() == null || request.getComment().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        return leadService.createLeadActivity(id, request.getType(), request.getComment().trim())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Lead> updateLeadStatus(
            @PathVariable Long id,
            @RequestBody LeadStatusUpdateRequest request
    ) {
        if (request == null || request.getStatus() == null) {
            return ResponseEntity.badRequest().build();
        }

        return leadService.updateLeadStatus(id, request.getStatus())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/status-events")
    public ResponseEntity<List<LeadStatusEvent>> getLeadStatusEvents(@PathVariable Long id) {
        return leadService.getLeadStatusEvents(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/tasks")
    public ResponseEntity<List<LeadTask>> getLeadTasks(@PathVariable Long id) {
        return leadService.getLeadTasks(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/tasks")
    public ResponseEntity<LeadTask> createLeadTask(
            @PathVariable Long id,
            @RequestBody LeadTaskCreateRequest request
    ) {
        if (request == null || request.getTitle() == null || request.getTitle().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        return leadService.createLeadTask(id, request.getTitle().trim(), request.getDueDate(), request.getPriority())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/tasks/{taskId}")
    public ResponseEntity<LeadTask> updateLeadTask(
            @PathVariable Long id,
            @PathVariable Long taskId,
            @RequestBody LeadTaskUpdateRequest request
    ) {
        if (request == null || request.getDone() == null) {
            return ResponseEntity.badRequest().build();
        }

        return leadService.updateLeadTaskDone(id, taskId, request.getDone())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}/tasks/{taskId}")
    public ResponseEntity<Void> deleteLeadTask(
            @PathVariable Long id,
            @PathVariable Long taskId
    ) {
        boolean deleted = leadService.deleteLeadTask(id, taskId);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable Long id) {
        leadService.deleteLead(id);
        return ResponseEntity.noContent().build();
    }
}
