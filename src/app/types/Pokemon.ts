export type PokemonT = {
    id: number,
    name: string,
    height: number,
    weight: number,
    sprites: {
        front_default: string
    },
    types: {
        slot: number,
        type: { name: string, url: string }
    }[]
}

export type PokemonListItemT = {
    name: string,
    url: string
}

export type InfoT = {
    count: number,
    next: string | null,
    previous: string | null
}

export type ResultPokemonsT = {
    info: InfoT,
    results: PokemonListItemT[]
}

export type ItemT = {
    id: number,
    name: string,
    cost: number,
    sprites: {
        default: string
    }
}
