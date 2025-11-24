package com.pokedex.pb.controller;

import com.pokedex.pb.dto.PokemonListResponse;
import com.pokedex.pb.dto.PokemonResponse;
import com.pokedex.pb.service.PokedexService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/pokemons")
public class PokedexController {
    private final PokedexService pokedexService;

    public PokedexController(PokedexService pokedexService) {
        this.pokedexService = pokedexService;
    }

    @GetMapping("/{name}")
    public ResponseEntity<PokemonResponse> getPokemon(@PathVariable String name) {
        return ResponseEntity.ok().body(pokedexService.getPokemon(name.toLowerCase()));
    }

    @GetMapping()
    public  ResponseEntity<PokemonListResponse> getPokemonList() {
        return ResponseEntity.ok().body(pokedexService.getPokemonList());
    }
}
