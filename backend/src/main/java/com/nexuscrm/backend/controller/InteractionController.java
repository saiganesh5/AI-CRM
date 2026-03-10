package com.nexuscrm.backend.controller;

import com.nexuscrm.backend.model.Interaction;
import com.nexuscrm.backend.service.InteractionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/interactions")
public class InteractionController {

    private final InteractionService interactionService;

    public InteractionController(InteractionService interactionService) {
        this.interactionService = interactionService;
    }

    @GetMapping
    public ResponseEntity<List<Interaction>> getAll(@RequestParam(required = false) String contactId) {
        if (contactId != null && !contactId.isBlank()) {
            return ResponseEntity.ok(interactionService.findByContactId(contactId));
        }
        return ResponseEntity.ok(interactionService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Interaction> getById(@PathVariable String id) {
        return ResponseEntity.ok(interactionService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Interaction> create(@RequestBody Interaction interaction) {
        return ResponseEntity.ok(interactionService.create(interaction));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Interaction> update(@PathVariable String id, @RequestBody Interaction interaction) {
        return ResponseEntity.ok(interactionService.update(id, interaction));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        interactionService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
