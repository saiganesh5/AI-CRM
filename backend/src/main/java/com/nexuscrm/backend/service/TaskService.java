package com.nexuscrm.backend.service;

import com.nexuscrm.backend.exception.ResourceNotFoundException;
import com.nexuscrm.backend.model.Task;
import com.nexuscrm.backend.repository.TaskRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<Task> findAll() {
        return taskRepository.findAll();
    }

    public List<Task> findByDealId(String dealId) {
        return taskRepository.findByDealId(dealId);
    }

    public Task findById(String id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", id));
    }

    public Task create(Task task) {
        return taskRepository.save(task);
    }

    public Task update(String id, Task updated) {
        Task task = findById(id);
        task.setDescription(updated.getDescription());
        task.setDueDate(updated.getDueDate());
        task.setStatus(updated.getStatus());
        task.setDealId(updated.getDealId());
        return taskRepository.save(task);
    }

    public void delete(String id) {
        findById(id);
        taskRepository.deleteById(id);
    }
}
