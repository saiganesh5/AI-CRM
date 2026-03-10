package com.nexuscrm.backend.service;

import com.nexuscrm.backend.exception.ResourceNotFoundException;
import com.nexuscrm.backend.model.Account;
import com.nexuscrm.backend.repository.AccountRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AccountService {

    private final AccountRepository accountRepository;

    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public List<Account> findAll() {
        return accountRepository.findAll();
    }

    public Account findById(String id) {
        return accountRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Account", id));
    }

    public Account create(Account account) {
        return accountRepository.save(account);
    }

    public Account update(String id, Account updated) {
        Account account = findById(id);
        account.setName(updated.getName());
        account.setWebsite(updated.getWebsite());
        account.setSummary(updated.getSummary());
        account.setHealthScore(updated.getHealthScore());
        account.setIndustry(updated.getIndustry());
        account.setEmployeeCount(updated.getEmployeeCount());
        return accountRepository.save(account);
    }

    public void delete(String id) {
        findById(id);
        accountRepository.deleteById(id);
    }
}
