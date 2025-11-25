package com.pokedex.pb.service;

import com.pokedex.pb.dto.PokemonListResponse;
import com.pokedex.pb.dto.PokemonResponse;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;

@Service
public class PokedexService {
    public WebClient pokeClient;

    public PokedexService(WebClient pokeClient) {
        this.pokeClient = pokeClient;
    }

    @Cacheable(cacheNames = "pokemon", key = "'name:' + #name")
    public PokemonResponse getPokemon(String name) {
        return pokeClient.get()
                .uri("/pokemon/{name}", name)
                .retrieve()
                .bodyToMono(PokemonResponse.class)
                .block();
    }

    public PokemonListResponse getPokemonList() {
        return pokeClient.get()
                .uri("/pokemon?limit=10000")
                .retrieve()
                .bodyToMono(PokemonListResponse.class)
                .block();
    }
}
