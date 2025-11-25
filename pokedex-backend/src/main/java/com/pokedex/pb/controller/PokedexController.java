package com.pokedex.pb.controller;

import com.pokedex.pb.dto.GenericErrorDTO;
import com.pokedex.pb.dto.PokemonListResponse;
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

    private boolean isNumeric(String value) {
        return value != null && value.chars().allMatch(Character::isDigit);
    }

    @GetMapping("/{name}")
    public ResponseEntity<?> getPokemon(@PathVariable String name) {
        String trimmed = name.trim();

        if (isNumeric(trimmed)) {
            return ResponseEntity.badRequest().body(new GenericErrorDTO("'name' cannot be a numeric value"));
        }
        return ResponseEntity.ok().body(pokedexService.getPokemon(trimmed.toLowerCase()));
    }

    @GetMapping()
    public  ResponseEntity<?> getPokemonList() {
        return ResponseEntity.ok().body(pokedexService.getPokemonList());
    }
}
