package com.nexuscrm.backend.repository;

import com.nexuscrm.backend.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContactRepository extends JpaRepository<Contact, String> {
    List<Contact> findByAccountId(String accountId);
}
