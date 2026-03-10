package com.nexuscrm.backend.controller;

import com.nexuscrm.backend.model.Deal;
import com.nexuscrm.backend.service.DealService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/deals")
public class DealController {

    private final DealService dealService;

    public DealController(DealService dealService) {
        this.dealService = dealService;
    }

    @GetMapping
    public ResponseEntity<List<Deal>> getAll(@RequestParam(required = false) String accountId) {
        if (accountId != null && !accountId.isBlank()) {
            return ResponseEntity.ok(dealService.findByAccountId(accountId));
        }
        return ResponseEntity.ok(dealService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Deal> getById(@PathVariable String id) {
        return ResponseEntity.ok(dealService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Deal> create(@RequestBody Deal deal) {
        return ResponseEntity.ok(dealService.create(deal));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Deal> update(@PathVariable String id, @RequestBody Deal deal) {
        return ResponseEntity.ok(dealService.update(id, deal));
    }

    @PatchMapping("/{id}/stage")
    public ResponseEntity<Deal> updateStage(@PathVariable String id, @RequestBody Map<String, String> body) {
        String stage = body.get("stage");
        return ResponseEntity.ok(dealService.updateStage(id, stage));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        dealService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
