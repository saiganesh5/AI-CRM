package com.nexuscrm.backend.model.enums;

import com.fasterxml.jackson.annotation.JsonValue;

public enum InteractionType {
    EMAIL("Email"),
    MEETING("Meeting"),
    CALL("Call"),
    LINKEDIN("LinkedIn");

    private final String value;

    InteractionType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }
}
