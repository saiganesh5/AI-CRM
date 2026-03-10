package com.nexuscrm.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "accounts")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String name;

    private String website;

    @Column(length = 2000)
    private String summary;

    private Integer healthScore;

    private String industry;

    private Integer employeeCount;
}
