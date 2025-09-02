import { PokemonsResponse, SimplePokemon, PokemonGrid } from "@/pokemons";

const getPokemons = async(limit= 20, offset= 0): Promise<SimplePokemon[]> => {
  const data: PokemonsResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`)
    .then( res => res.json())

    const pokemons = data.results.map( pokemon => ({
      id: pokemon.url.split('/').at(-2)!,
      name: pokemon.name
    }))

    //throw new Error('Esto es un error que no debería de suseder')
    return pokemons;
}

export default async function PokemonsPage() {
  const pokemons = await getPokemons(60, 0)
  return (
    <div className="flex flex-col">
      <span className="text-5xl m-2">Listado de pokemons <small>estático</small></span>  
      <PokemonGrid pokemonsitos={ pokemons } /> 
    </div> 
  );
}