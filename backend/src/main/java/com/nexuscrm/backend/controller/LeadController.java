package com.nexuscrm.backend.controller;

import com.nexuscrm.backend.model.Lead;
import com.nexuscrm.backend.service.LeadService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/leads")
public class LeadController {

    private final LeadService leadService;

    public LeadController(LeadService leadService) {
        this.leadService = leadService;
    }

    @GetMapping
    public ResponseEntity<List<Lead>> getAll(@RequestParam(required = false) String search) {
        if (search != null && !search.isBlank()) {
            return ResponseEntity.ok(leadService.search(search));
        }
        return ResponseEntity.ok(leadService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Lead> getById(@PathVariable String id) {
        return ResponseEntity.ok(leadService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Lead> create(@RequestBody Lead lead) {
        return ResponseEntity.ok(leadService.create(lead));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Lead> update(@PathVariable String id, @RequestBody Lead lead) {
        return ResponseEntity.ok(leadService.update(id, lead));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        leadService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
