"use client";
import { useEffect, useState } from "react";
import { ResultPokemonsT, PokemonT } from "../types/Pokemon";
import api from "@/api/api";
import PokemonCard from "../components/PokemonCard";
import Paginador from "../components/Paginador";

const PokemonsPage = () => {
    const [pokemons, setPokemons] = useState<PokemonT[]>([]);
    const [info, setInfo] = useState<ResultPokemonsT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const offset = (page - 1) * 20;

    const fetchPokemons = () => {
        setLoading(true);
        api.get(`/pokemon?limit=20&offset=${offset}`)
            .then((e) => {
                const { data }: { data: ResultPokemonsT } = e;
                setInfo(data);

                const requests = data.results.map((p) =>
                    api.get(p.url).then((r) => r.data)
                );

                Promise.all(requests).then((results) => {
                    setPokemons(results);
                });
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPokemons();
    }, [page]);

    if (loading) return <h1>Loading...</h1>;

    return (
        <div className="ContainerPokemons">
            {pokemons.map((e) => (
                <PokemonCard key={e.id} pokemon={e} />
            ))}
            <Paginador
                next={!!info?.next}
                prev={!!info?.previous}
                page={page}
                setPage={(e) => setPage(e)}
            />
        </div>
    );
};

export default PokemonsPage;
