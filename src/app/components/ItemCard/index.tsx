import { ItemT } from "@/app/types/Pokemon";

const ItemCard = ({ item }: { item: ItemT }) => {
    return (
        <div className="ContainerCard">
            <img src={item.sprites.default} alt={item.name} />
            <h2>{item.name}</h2>
            <p>Cost: {item.cost}</p>
        </div>
    );
};

export default ItemCard;
