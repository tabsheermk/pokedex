package com.pokedex.pb.controller;

import com.pokedex.pb.dto.PokemonResponse;
import com.pokedex.pb.service.PokedexService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PokedexController {
    private final PokedexService pokedexService;

    public PokedexController(PokedexService pokedexService) {
        this.pokedexService = pokedexService;
    }

    @GetMapping("/{name}")
    public PokemonResponse getPokemon(@PathVariable String name) {
        return pokedexService.getPokemon(name.toLowerCase());
    }
}
