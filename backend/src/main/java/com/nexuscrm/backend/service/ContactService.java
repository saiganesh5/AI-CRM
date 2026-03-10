package com.nexuscrm.backend.service;

import com.nexuscrm.backend.exception.ResourceNotFoundException;
import com.nexuscrm.backend.model.Contact;
import com.nexuscrm.backend.repository.ContactRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ContactService {

    private final ContactRepository contactRepository;

    public ContactService(ContactRepository contactRepository) {
        this.contactRepository = contactRepository;
    }

    public List<Contact> findAll() {
        return contactRepository.findAll();
    }

    public List<Contact> findByAccountId(String accountId) {
        return contactRepository.findByAccountId(accountId);
    }

    public Contact findById(String id) {
        return contactRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact", id));
    }

    public Contact create(Contact contact) {
        return contactRepository.save(contact);
    }

    public Contact update(String id, Contact updated) {
        Contact contact = findById(id);
        contact.setName(updated.getName());
        contact.setEmail(updated.getEmail());
        contact.setRole(updated.getRole());
        contact.setSentiment(updated.getSentiment());
        contact.setReportsToId(updated.getReportsToId());
        contact.setAccountId(updated.getAccountId());
        return contactRepository.save(contact);
    }

    public void delete(String id) {
        findById(id);
        contactRepository.deleteById(id);
    }
}
