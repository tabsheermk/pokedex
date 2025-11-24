package com.pokedex.pb.dto;

import lombok.Data;

@Data
public class PokemonResponse {
    private int id;
    private String name;
    private Sprites sprites;

    @Data
    public static class Sprites {
        private String front_default;
    }
}
