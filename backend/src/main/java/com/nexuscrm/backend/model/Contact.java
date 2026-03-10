package com.nexuscrm.backend.model;

import com.nexuscrm.backend.model.enums.Sentiment;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "contacts")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Contact {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String accountId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String email;

    private String role;

    @Enumerated(EnumType.STRING)
    private Sentiment sentiment;

    private String reportsToId;
}
