package com.nexuscrm.backend.repository;

import com.nexuscrm.backend.model.Interaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InteractionRepository extends JpaRepository<Interaction, String> {
    List<Interaction> findByContactId(String contactId);
}
