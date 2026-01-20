package com.erp.autos.erp_venta_autos.application.service;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.util.HashMap;
import java.util.Map;

@Service
public class WatsonAssistantService {

    private final WebClient webClient;

    // Configura tu instanceId, assistantId y API key
    private final String instanceId = "567aabd3-9240-4a25-a2f2-7e4a47287770";
    private final String assistantId = "599cfc46-25ad-4081-b410-51afcd3b560a";
    private final String apiKey = "nFYnpxJAWZ5K_yEEaRbuYtjD1iCt78PY5DaSTwoOZDNb";
    private final String region = "au-syd";
    private final String version = "2021-06-14";

    public WatsonAssistantService() {
        this.webClient = WebClient.builder()
                .baseUrl("https://api." + region + ".assistant.watson.cloud.ibm.com/instances/" + instanceId + "/v2/assistants/" + assistantId)
                .defaultHeaders(headers -> headers.setBasicAuth("apikey", apiKey))
                .build();
    }

    // 1️⃣ Crear sesión
    private String createSession() {
        Map<String, Object> response = webClient.post()
                .uri(uriBuilder -> uriBuilder.path("/sessions")
                        .queryParam("version", version)
                        .build())
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(Map.class)
                .block();

        return (String) response.get("session_id");
    }

    // 2️⃣ Enviar mensaje usando la sesión
    public String sendMessage(String message) {
        String sessionId = createSession(); // crea sesión
        if (sessionId == null) throw new RuntimeException("No se pudo crear session_id");

        Map<String, Object> input = new HashMap<>();
        input.put("text", message);

        Map<String, Object> payload = new HashMap<>();
        payload.put("input", input);

        Map<String, Object> response = webClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path("/sessions/{sessionId}/message")
                        .queryParam("version", version)
                        .build(sessionId))
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.APPLICATION_JSON)
                .bodyValue(payload)
                .retrieve()
                .bodyToMono(Map.class)
                .block();

        // Extraer texto de la respuesta
        if (response != null && response.containsKey("output")) {
            Map output = (Map) response.get("output");
            if (output.containsKey("generic")) {
                var genericList = (java.util.List) output.get("generic");
                if (!genericList.isEmpty()) {
                    Map first = (Map) genericList.get(0);
                    return (String) first.get("text");
                }
            }
        }
        return "No response from Watson";
    }
}
