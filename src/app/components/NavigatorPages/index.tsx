import Link from "next/link";
import "./style.css"

const NavigatorPages = () => {
    const enlaces = [
        { name: "Home", link: "/" },
        { name: "Pokemons", link: "/pokemons" },
        { name: "Items", link: "/items" },
        { name: "Locations", link: "/locations" },
    ];

    return (
        <div className="NavigatorContainer">
            {enlaces.map((e) => (
                <Link key={e.link} href={e.link}>{e.name}</Link>
            ))}
        </div>
    );
};

export default NavigatorPages;
