"use client";

import { useAppSelector } from "@/store";
import { PokemonGrid } from "./PokemonGrid";
import { IoHeartOutline } from "react-icons/io5";

export const PokemonGridFavorite = () => {
  const favoritePokemons = useAppSelector((state) =>
    Object.values(state.pokemons.favorites),
  );
  /*   const favoritePokemonsCache = useRef<SimplePokemon[] | null>(null);

  if (!favoritePokemonsCache.current) {
    favoritePokemonsCache.current = favoritePokemons;
  }
 */
  if (favoritePokemons.length === 0) {
    return <NoFavorites />;
  }

  return <PokemonGrid pokemons={favoritePokemons} />;
};

const NoFavorites = () => {
  return (
    <div className="flex flex-col h-[50vh] items-center justify-center">
      <IoHeartOutline size={100} className="text-red-500" />
      <span>No hay favoritos</span>
    </div>
  );
};
