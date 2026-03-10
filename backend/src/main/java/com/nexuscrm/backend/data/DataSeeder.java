package com.nexuscrm.backend.data;

import com.nexuscrm.backend.model.*;
import com.nexuscrm.backend.model.enums.*;
import com.nexuscrm.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final LeadRepository leadRepository;
    private final AccountRepository accountRepository;
    private final ContactRepository contactRepository;
    private final DealRepository dealRepository;
    private final InteractionRepository interactionRepository;
    private final TaskRepository taskRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      LeadRepository leadRepository,
                      AccountRepository accountRepository,
                      ContactRepository contactRepository,
                      DealRepository dealRepository,
                      InteractionRepository interactionRepository,
                      TaskRepository taskRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.leadRepository = leadRepository;
        this.accountRepository = accountRepository;
        this.contactRepository = contactRepository;
        this.dealRepository = dealRepository;
        this.interactionRepository = interactionRepository;
        this.taskRepository = taskRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Only seed if DB is empty
        if (userRepository.count() > 0) {
            System.out.println("Database already seeded. Skipping...");
            return;
        }

        System.out.println("Seeding database with mock data...");

        // --- User ---
        User user = userRepository.save(User.builder()
                .name("Alex Rivers")
                .email("alex@nexuscrm.com")
                .password(passwordEncoder.encode("password123"))
                .role("AE")
                .build());

        // --- Leads ---
        Lead lead1 = leadRepository.save(Lead.builder()
                .name("Sarah Chen")
                .email("sarah.chen@acme.com")
                .company("Acme Corp")
                .title("VP of Operations")
                .status(LeadStatus.ENRICHED)
                .industry("Cloud Infrastructure")
                .techStack(List.of("AWS", "Kubernetes", "Terraform"))
                .newsSummary("Acme Corp recently raised $50M in Series C to expand their edge computing capabilities.")
                .buyerPersona("Economic Buyer")
                .createdAt(Instant.parse("2024-03-01T10:00:00Z"))
                .build());

        Lead lead2 = leadRepository.save(Lead.builder()
                .name("Michael Scott")
                .email("m.scott@dundermifflin.com")
                .company("Dunder Mifflin")
                .title("Regional Manager")
                .status(LeadStatus.NEW)
                .createdAt(Instant.parse("2024-03-05T14:30:00Z"))
                .build());

        Lead lead3 = leadRepository.save(Lead.builder()
                .name("Elena Rodriguez")
                .email("elena@cyberdyne.io")
                .company("Cyberdyne Systems")
                .title("Head of Engineering")
                .status(LeadStatus.QUALIFIED)
                .industry("Artificial Intelligence")
                .techStack(List.of("Python", "PyTorch", "NVIDIA"))
                .newsSummary("Cyberdyne is pioneering new neural network architectures for robotics.")
                .buyerPersona("Technical Influencer")
                .createdAt(Instant.parse("2024-02-20T09:15:00Z"))
                .build());

        // --- Accounts ---
        Account acme = accountRepository.save(Account.builder()
                .name("Acme Corp")
                .website("https://acme.com")
                .summary("A leading provider of cloud infrastructure solutions with a focus on edge computing.")
                .healthScore(85)
                .industry("Cloud Infrastructure")
                .employeeCount(1500)
                .build());

        Account cyberdyne = accountRepository.save(Account.builder()
                .name("Cyberdyne Systems")
                .website("https://cyberdyne.io")
                .summary("Specializing in advanced AI and robotics for industrial applications.")
                .healthScore(92)
                .industry("AI & Robotics")
                .employeeCount(500)
                .build());

        // --- Contacts ---
        Contact sarah = contactRepository.save(Contact.builder()
                .accountId(acme.getId())
                .name("Sarah Chen")
                .email("sarah.chen@acme.com")
                .role("VP Operations")
                .sentiment(Sentiment.Positive)
                .build());

        Contact john = contactRepository.save(Contact.builder()
                .accountId(acme.getId())
                .name("John Doe")
                .email("j.doe@acme.com")
                .role("IT Director")
                .sentiment(Sentiment.Neutral)
                .reportsToId(sarah.getId())
                .build());

        // --- Deals ---
        Deal deal1 = dealRepository.save(Deal.builder()
                .accountId(acme.getId())
                .name("Acme Corp - Enterprise License")
                .value(150000.0)
                .stage(DealStage.PROPOSAL)
                .closeDate(LocalDate.of(2024, 6, 30))
                .momentumScore(78)
                .nextBestAction("Send updated ROI analysis for Q3 budget planning.")
                .healthStatus(HealthStatus.ON_TRACK)
                .build());

        Deal deal2 = dealRepository.save(Deal.builder()
                .accountId(cyberdyne.getId())
                .name("Cyberdyne - AI Integration")
                .value(85000.0)
                .stage(DealStage.DEMO)
                .closeDate(LocalDate.of(2024, 5, 15))
                .momentumScore(45)
                .nextBestAction("Re-engage technical lead after security review delay.")
                .healthStatus(HealthStatus.AT_RISK)
                .build());

        // --- Interactions ---
        Interaction interaction1 = interactionRepository.save(Interaction.builder()
                .contactId(sarah.getId())
                .type(InteractionType.MEETING)
                .date(Instant.parse("2024-03-08T15:00:00Z"))
                .summary("Discussed Q3 expansion plans. Sarah is interested in the edge module but needs to see performance benchmarks.")
                .sentiment(Sentiment.Positive)
                .transcript("Sarah: We are looking at expanding to 5 new regions... AE: Our edge module handles that with < 10ms latency...")
                .actionItems(List.of("Send latency benchmarks", "Schedule demo with John Doe"))
                .build());

        // --- Tasks ---
        Task task1 = taskRepository.save(Task.builder()
                .dealId(deal1.getId())
                .description("Send latency benchmarks to Sarah")
                .dueDate(LocalDate.of(2024, 3, 12))
                .status(TaskStatus.Pending)
                .build());

        System.out.println("Database seeded successfully!");
        System.out.println("  - 1 user (alex@nexuscrm.com / password123)");
        System.out.println("  - 3 leads, 2 accounts, 2 contacts, 2 deals, 1 interaction, 1 task");
    }
}
