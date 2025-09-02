import { SimplePokemon } from "@/pokemons"
import { PokemonCard } from './PokemonCard'

interface Props {
  pokemonsitos: SimplePokemon[];
}

export const PokemonGrid = ( { pokemonsitos }: Props) => {
  return (
     <div className="flex flex-wrap gap-10 items-center justify-center">
      { pokemonsitos.map((pokemon) => ( 
        <PokemonCard 
          key= {pokemon.id}
          pokemon= {pokemon}
        />
        /*<Image 
          key= {pokemon.id}
          src= {`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
          width= {100}
          height= {100}
          alt= "nombre"
        />
        */
        
      )) 
      }
    </div>
  )
}
