package com.erp.autos.erp_venta_autos.presentation.controller;

import com.erp.autos.erp_venta_autos.application.service.WatsonAssistantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/watson")
public class WatsonAssistantController {

    private final WatsonAssistantService service;

    public WatsonAssistantController(WatsonAssistantService service) {
        this.service = service;
    }

    @PostMapping("/message")
    public ResponseEntity<String> sendMessage(@RequestBody Map<String, String> body) {
        String userMessage = body.get("message");
        String response = service.sendMessage(userMessage);
        return ResponseEntity.ok(response);
    }
}

