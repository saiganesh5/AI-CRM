package com.nexuscrm.backend.repository;

import com.nexuscrm.backend.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, String> {
    List<Task> findByDealId(String dealId);
}
