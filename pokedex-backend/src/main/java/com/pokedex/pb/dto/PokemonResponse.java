package com.pokedex.pb.dto;

import lombok.Data;

import java.util.List;

@Data
public class PokemonResponse {
    private int id;
    private String name;
    private Sprites sprites;
    private List<TypeSlot> types;
    private List<AbilitySlot> abilities;
    private List<StatSlot> stats;

    @Data
    public static class Sprites {
        private String front_default;
    }

    @Data
    public static class TypeSlot {
        private Type type;

        @Data
        public static class Type {
            private String name;
        }
    }

    @Data
    public static class AbilitySlot {
        private Ability ability;
        private boolean is_hidden;

        @Data
        public static class Ability {
            private String name;
        }
    }

    @Data
    public static class StatSlot {
        private int base_stat;
        private Stat stat;

        @Data
        public static class Stat {
            private String name;
        }
    }
}

