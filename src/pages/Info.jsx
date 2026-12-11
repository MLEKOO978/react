import { useState, useEffect } from "react";
import RandomCat from "../components/RandomCat";

function Info() {
    const [kot, setKot] = useState(null);

    const pobierzKota = RandomCat(setKot);

    useEffect(() => {
        pobierzKota();
    }, []);

    return (
        <div>
            <h1>Cat info</h1>

            <button onClick={pobierzKota}>
                Random cat
            </button>

            {kot && (
                <div>
                    <img src={kot.url} width="350" />

                    <h2>{kot.name}</h2>
                    <p>Origin: {kot.origin}</p>
                    <p>History: {kot.history}</p>
                    <p>Temperament: {kot.temperament}</p>
                    <p>Lifespan: {kot.lifespan}</p>
                    <p>Description: {kot.description}</p>
                    <p>Fur length: {kot.furLength}</p>
                </div>
            )}
        </div>
    );
}

export default Info;