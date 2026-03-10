package com.nexuscrm.backend.model;

import com.nexuscrm.backend.model.enums.InteractionType;
import com.nexuscrm.backend.model.enums.Sentiment;
import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "interactions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Interaction {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String contactId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private InteractionType type;

    @Column(nullable = false)
    private Instant date;

    @Column(length = 2000)
    private String summary;

    @Enumerated(EnumType.STRING)
    private Sentiment sentiment;

    @Column(length = 5000)
    private String transcript;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "interaction_action_items", joinColumns = @JoinColumn(name = "interaction_id"))
    @Column(name = "action_item")
    private List<String> actionItems;
}
