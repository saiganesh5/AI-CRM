package com.nexuscrm.backend.model.enums;

import com.fasterxml.jackson.annotation.JsonValue;

public enum DealStage {
    DISCOVERY("Discovery"),
    DEMO("Demo"),
    PROPOSAL("Proposal"),
    NEGOTIATION("Negotiation"),
    CLOSED_WON("Closed Won"),
    CLOSED_LOST("Closed Lost");

    private final String value;

    DealStage(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    public static DealStage fromValue(String value) {
        for (DealStage stage : values()) {
            if (stage.value.equalsIgnoreCase(value)) {
                return stage;
            }
        }
        throw new IllegalArgumentException("Unknown DealStage: " + value);
    }
}
