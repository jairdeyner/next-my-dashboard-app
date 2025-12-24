import { Middleware } from "@reduxjs/toolkit";
import { RootState } from "..";
import { toggleFavorite } from "../pokemons/pokemonsSlice";

export const localStorageMiddleware: Middleware<{}, RootState> = (state) => {
  return (next) => (action) => {
    next(action);

    if (toggleFavorite.match(action)) {
      const pokemons = state.getState().pokemons.favorites;

      localStorage.setItem("favorite-pokemons", JSON.stringify(pokemons));
      return;
    }
  };
};
