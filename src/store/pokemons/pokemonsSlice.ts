import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SimplePokemon } from "@/pokemons";

/*
  {
    favorites: {
      "1": { id: String(1), name: "bulbasour" },
      "3": { id: String(3), name: "venusaur" },
    }
  }
*/

interface PokemonsState {
  favorites: {
    [key: string]: SimplePokemon;
  };
}

/* const getInitialState = (): PokemonsState => {
  // if (typeof localStorage === "undefined") return { favorites: {} };

  const favorites = JSON.parse(
    localStorage.getItem("favorite-pokemons") ?? "{}",
  );

  return favorites;
};
 */

const initialState: PokemonsState = {
  favorites: {},
  // ...getInitialState(),
  // "1": { id: String(1), name: "bulbasour" },
  // "3": { id: String(3), name: "venusaur" },
  // "4": { id: String(4), name: "charmander" },
};

const pokemonsSlice = createSlice({
  name: "pokemons",
  initialState,
  reducers: {
    setFavoritePokemons(
      state,
      action: PayloadAction<{ [key: string]: SimplePokemon }>,
    ) {
      state.favorites = action.payload;
    },

    toggleFavorite(state, action: PayloadAction<SimplePokemon>) {
      const pokemon = action.payload;
      const { id } = pokemon;

      if (state.favorites[id]) {
        delete state.favorites[id];
      } else {
        state.favorites[id] = pokemon;
      }

      // localStorage.setItem("favorite-pokemons", JSON.stringify(state.favorites));
    },
  },
});

export const { toggleFavorite, setFavoritePokemons } = pokemonsSlice.actions;

export default pokemonsSlice.reducer;
