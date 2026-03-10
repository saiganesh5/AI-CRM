package com.nexuscrm.backend.service;

import com.nexuscrm.backend.exception.ResourceNotFoundException;
import com.nexuscrm.backend.model.Deal;
import com.nexuscrm.backend.model.enums.DealStage;
import com.nexuscrm.backend.repository.DealRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DealService {

    private final DealRepository dealRepository;

    public DealService(DealRepository dealRepository) {
        this.dealRepository = dealRepository;
    }

    public List<Deal> findAll() {
        return dealRepository.findAll();
    }

    public List<Deal> findByAccountId(String accountId) {
        return dealRepository.findByAccountId(accountId);
    }

    public Deal findById(String id) {
        return dealRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Deal", id));
    }

    public Deal create(Deal deal) {
        return dealRepository.save(deal);
    }

    public Deal update(String id, Deal updated) {
        Deal deal = findById(id);
        deal.setName(updated.getName());
        deal.setValue(updated.getValue());
        deal.setStage(updated.getStage());
        deal.setCloseDate(updated.getCloseDate());
        deal.setMomentumScore(updated.getMomentumScore());
        deal.setNextBestAction(updated.getNextBestAction());
        deal.setHealthStatus(updated.getHealthStatus());
        deal.setAccountId(updated.getAccountId());
        return dealRepository.save(deal);
    }

    public Deal updateStage(String id, String stage) {
        Deal deal = findById(id);
        deal.setStage(DealStage.fromValue(stage));
        return dealRepository.save(deal);
    }

    public void delete(String id) {
        findById(id);
        dealRepository.deleteById(id);
    }
}
