import { Metadata } from "next";
import {
  PokemonGrid,
  type PokemonsResponse,
  type SimplePokemon,
} from "@/pokemons";

export const metadata: Metadata = {
  title: "Favoritos",
  description: "Pokemones favoritos",
};

export default async function PokemonsPage() {
  return (
    <div className="flex flex-col">
      <span className="text-5xl my-2">
        Pokémons favoritos <small className="text-blue-500">Gloval state</small>
      </span>

      <PokemonGrid pokemons={[]} />
    </div>
  );
}
