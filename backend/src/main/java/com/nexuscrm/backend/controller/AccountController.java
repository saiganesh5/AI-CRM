package com.nexuscrm.backend.controller;

import com.nexuscrm.backend.model.Account;
import com.nexuscrm.backend.model.Contact;
import com.nexuscrm.backend.model.Deal;
import com.nexuscrm.backend.service.AccountService;
import com.nexuscrm.backend.service.ContactService;
import com.nexuscrm.backend.service.DealService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;
    private final ContactService contactService;
    private final DealService dealService;

    public AccountController(AccountService accountService, ContactService contactService, DealService dealService) {
        this.accountService = accountService;
        this.contactService = contactService;
        this.dealService = dealService;
    }

    @GetMapping
    public ResponseEntity<List<Account>> getAll() {
        return ResponseEntity.ok(accountService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Account> getById(@PathVariable String id) {
        return ResponseEntity.ok(accountService.findById(id));
    }

    @PostMapping
    public ResponseEntity<Account> create(@RequestBody Account account) {
        return ResponseEntity.ok(accountService.create(account));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Account> update(@PathVariable String id, @RequestBody Account account) {
        return ResponseEntity.ok(accountService.update(id, account));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        accountService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/contacts")
    public ResponseEntity<List<Contact>> getContacts(@PathVariable String id) {
        return ResponseEntity.ok(contactService.findByAccountId(id));
    }

    @GetMapping("/{id}/deals")
    public ResponseEntity<List<Deal>> getDeals(@PathVariable String id) {
        return ResponseEntity.ok(dealService.findByAccountId(id));
    }
}
