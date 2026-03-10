package com.nexuscrm.backend.model.enums;

import com.fasterxml.jackson.annotation.JsonValue;

public enum HealthStatus {
    ON_TRACK("On Track"),
    AT_RISK("At Risk"),
    STALLED("Stalled");

    private final String value;

    HealthStatus(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }
}
