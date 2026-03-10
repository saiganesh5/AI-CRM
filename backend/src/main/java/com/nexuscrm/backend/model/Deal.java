package com.nexuscrm.backend.model;

import com.nexuscrm.backend.model.enums.DealStage;
import com.nexuscrm.backend.model.enums.HealthStatus;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "deals")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Deal {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String accountId;

    @Column(nullable = false)
    private String name;

    private Double value;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DealStage stage;

    private LocalDate closeDate;

    private Integer momentumScore;

    @Column(length = 1000)
    private String nextBestAction;

    @Enumerated(EnumType.STRING)
    private HealthStatus healthStatus;
}
