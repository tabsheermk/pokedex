package com.pokedex.pb.service;

import com.pokedex.pb.dto.PokemonResponse;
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

    public PokemonResponse getPokemon(String nameOrId) {
        return pokeClient.get()
                .uri("/pokemon/{id}", nameOrId)
                .retrieve()
                .bodyToMono(PokemonResponse.class)
                .block();
    }
}
