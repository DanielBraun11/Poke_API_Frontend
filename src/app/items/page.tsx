"use client";
import { useEffect, useState } from "react";
import { ResultPokemonsT,  ItemT } from "../types/Pokemon";
import api from "@/api/api";
import ItemCard from "../components/ItemCard";
import Paginador from "../components/Paginador";

const ItemsPage = () => {
    const [items, setItems] = useState<ItemT[]>([]);
    const [info, setInfo] = useState<ResultPokemonsT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    const offset = (page - 1) * 20;

    const fetchItems = () => {
        setLoading(true);
        api.get(`/item?limit=20&offset=${offset}`)
            .then((e) => {
                const { data }: { data: ResultPokemonsT } = e;
                setInfo(data);

                const requests = data.results.map((p) =>
                    api.get(p.url).then((r) => r.data)
                );

                Promise.all(requests).then((results) => {
                    setItems(results);
                });
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchItems();
    }, [page]);

    if (loading) return <h1>Loading...</h1>;

    return (
        <div className="ContainerPokemons">
            {items.map((e) => (
                <ItemCard key={e.id} item={e} />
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

export default ItemsPage;
