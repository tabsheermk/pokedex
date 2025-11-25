package com.pokedex.pb.dto;

import lombok.Data;

@Data
public class GenericErrorDTO {
    public String message;

    public GenericErrorDTO() {
    }
    public GenericErrorDTO(String message) {
        this.message = message;
    }
}
