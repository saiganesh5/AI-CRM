package com.nexuscrm.backend.repository;

import com.nexuscrm.backend.model.Deal;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DealRepository extends JpaRepository<Deal, String> {
    List<Deal> findByAccountId(String accountId);
}
