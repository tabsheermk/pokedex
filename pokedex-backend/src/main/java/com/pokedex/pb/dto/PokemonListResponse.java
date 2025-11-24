package com.pokedex.pb.dto;

import lombok.Data;

import java.util.List;

@Data
public class PokemonListResponse {

    public int count;
    public List<PokemonListItem> results;

    @Data
    public static class PokemonListItem {
        public String name;
    }
}
