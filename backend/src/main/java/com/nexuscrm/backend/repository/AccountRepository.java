package com.nexuscrm.backend.repository;

import com.nexuscrm.backend.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, String> {
}
