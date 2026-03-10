package com.nexuscrm.backend.model;

import com.nexuscrm.backend.model.enums.LeadStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "leads")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Lead {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String company;

    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeadStatus status;

    private String industry;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "lead_tech_stack", joinColumns = @JoinColumn(name = "lead_id"))
    @Column(name = "tech")
    private List<String> techStack;

    @Column(length = 2000)
    private String newsSummary;

    private String buyerPersona;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = Instant.now();
        }
    }
}
