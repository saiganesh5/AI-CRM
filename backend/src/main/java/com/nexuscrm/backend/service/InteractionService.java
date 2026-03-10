package com.nexuscrm.backend.service;

import com.nexuscrm.backend.exception.ResourceNotFoundException;
import com.nexuscrm.backend.model.Interaction;
import com.nexuscrm.backend.repository.InteractionRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InteractionService {

    private final InteractionRepository interactionRepository;

    public InteractionService(InteractionRepository interactionRepository) {
        this.interactionRepository = interactionRepository;
    }

    public List<Interaction> findAll() {
        return interactionRepository.findAll();
    }

    public List<Interaction> findByContactId(String contactId) {
        return interactionRepository.findByContactId(contactId);
    }

    public Interaction findById(String id) {
        return interactionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interaction", id));
    }

    public Interaction create(Interaction interaction) {
        return interactionRepository.save(interaction);
    }

    public Interaction update(String id, Interaction updated) {
        Interaction interaction = findById(id);
        interaction.setContactId(updated.getContactId());
        interaction.setType(updated.getType());
        interaction.setDate(updated.getDate());
        interaction.setSummary(updated.getSummary());
        interaction.setSentiment(updated.getSentiment());
        interaction.setTranscript(updated.getTranscript());
        interaction.setActionItems(updated.getActionItems());
        return interactionRepository.save(interaction);
    }

    public void delete(String id) {
        findById(id);
        interactionRepository.deleteById(id);
    }
}
