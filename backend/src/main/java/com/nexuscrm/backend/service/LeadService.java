package com.nexuscrm.backend.service;

import com.nexuscrm.backend.exception.ResourceNotFoundException;
import com.nexuscrm.backend.model.Lead;
import com.nexuscrm.backend.repository.LeadRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LeadService {

    private final LeadRepository leadRepository;

    public LeadService(LeadRepository leadRepository) {
        this.leadRepository = leadRepository;
    }

    public List<Lead> findAll() {
        return leadRepository.findAll();
    }

    public List<Lead> search(String query) {
        return leadRepository.findByNameContainingIgnoreCaseOrCompanyContainingIgnoreCase(query, query);
    }

    public Lead findById(String id) {
        return leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead", id));
    }

    public Lead create(Lead lead) {
        return leadRepository.save(lead);
    }

    public Lead update(String id, Lead updated) {
        Lead lead = findById(id);
        lead.setName(updated.getName());
        lead.setEmail(updated.getEmail());
        lead.setCompany(updated.getCompany());
        lead.setTitle(updated.getTitle());
        lead.setStatus(updated.getStatus());
        lead.setIndustry(updated.getIndustry());
        lead.setTechStack(updated.getTechStack());
        lead.setNewsSummary(updated.getNewsSummary());
        lead.setBuyerPersona(updated.getBuyerPersona());
        return leadRepository.save(lead);
    }

    public void delete(String id) {
        findById(id); // verify exists
        leadRepository.deleteById(id);
    }
}
