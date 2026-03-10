package com.nexuscrm.backend.repository;

import com.nexuscrm.backend.model.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LeadRepository extends JpaRepository<Lead, String> {
    List<Lead> findByNameContainingIgnoreCaseOrCompanyContainingIgnoreCase(String name, String company);
}
