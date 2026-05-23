import { PokemonT } from "@/app/types/Pokemon";
import "./style.css"

const PokemonCard = ({ pokemon }: { pokemon: PokemonT }) => {
    return (
        <div className="ContainerCard">
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
            <h2>{pokemon.name}</h2>
            <p>Height: {pokemon.height}</p>
            <p>Weight: {pokemon.weight}</p>
            <p>Types: {pokemon.types.map((t) => t.type.name).join(", ")}</p>
        </div>
    );
};

export default PokemonCard;
