
import RandomCat from "./RandomCat";
import { useState, useEffect } from "react";

function Question({ setAnswer }) {
    const [kot1, setKot1] = useState(null);
    const [kot2, setKot2] = useState(null);
    const [kot3, setKot3] = useState(null);
    const [kot4, setKot4] = useState(null);

    const [type, setType] = useState(() => Math.floor(Math.random() * 3) + 1);
    const [correct, setCorrect] = useState(() => Math.floor(Math.random() * 4));
    const [odpowiedz, setOdpowiedz] = useState("");
    const [loading, setLoading] = useState(true);
    const [answered, setAnswered] = useState(false);

    const koty = [kot1, kot2, kot3, kot4];

    async function pobierzKoty(nowyType = type) {
        setLoading(true);

        let noweKoty = [];

        for (let i = 0; i < 4; i++) {
            noweKoty.push(await new Promise(resolve => {
                RandomCat(resolve)();
            }));
        }

        let poprawne = false;

while (!poprawne) {
    poprawne = true;

    for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {

            let odp1 = nowyType === 1 ? noweKoty[i].name :
                       nowyType === 2 ? noweKoty[i].origin :
                       noweKoty[i].history;

            let odp2 = nowyType === 1 ? noweKoty[j].name :
                       nowyType === 2 ? noweKoty[j].origin :
                       noweKoty[j].history;

            if (!odp1 || odp1 === odp2) {
                noweKoty[j] = await new Promise(resolve => {
                    RandomCat(resolve)();
                });

                poprawne = false;
                break;
            }
        }

        if (!poprawne) break;
    }
}

        setKot1(noweKoty[0]);
        setKot2(noweKoty[1]);
        setKot3(noweKoty[2]);
        setKot4(noweKoty[3]);

        setLoading(false);
    }

    useEffect(() => {
        pobierzKoty();
    }, []);

    if (loading || koty.some(kot => !kot)) {
        return <p>Loading...</p>;
    }

    let question = "";
    let poprawnaOdpowiedz = "";

    if (type === 1) {
        question = "What breed of cat is this?";
        poprawnaOdpowiedz = koty[correct].name;
    }

    if (type === 2) {
        question = "Where does this " + koty[correct].name + " originate from?";
        poprawnaOdpowiedz = koty[correct].origin;
    }

    if (type === 3) {
        question = "What is " + koty[correct].name + "'s history?";
        poprawnaOdpowiedz = koty[correct].history;
    }

    function wartosc(kot) {
        if (type === 1) return kot.name;
        if (type === 2) return kot.origin;
        if (type === 3) return kot.history;
    }

    async function sprawdzOdpowiedz(wybrana) {
        if (answered) return;

        setAnswered(true);

        if (wybrana === poprawnaOdpowiedz) {
            setOdpowiedz("Correct answer!");
            setAnswer(1);
        } else {
            setOdpowiedz("Wrong answer!");
            setAnswer(0);
        }

        await new Promise(resolve => setTimeout(resolve, 1000));

        setOdpowiedz("");

        const nowyType = Math.floor(Math.random() * 3) + 1;

        setType(nowyType);
        setCorrect(Math.floor(Math.random() * 4));

        await pobierzKoty(nowyType);

        setAnswered(false);
    }

    return (
        <div>
            <img src={koty[correct].url} width="350" />

            <h2>{question}</h2>

            <button disabled={answered} onClick={() => sprawdzOdpowiedz(wartosc(kot1))}>
                {wartosc(kot1)}
            </button>

            <br />
            <br />

            <button disabled={answered} onClick={() => sprawdzOdpowiedz(wartosc(kot2))}>
                {wartosc(kot2)}
            </button>

            <br />
            <br />

            <button disabled={answered} onClick={() => sprawdzOdpowiedz(wartosc(kot3))}>
                {wartosc(kot3)}
            </button>

            <br />
            <br />

            <button disabled={answered} onClick={() => sprawdzOdpowiedz(wartosc(kot4))}>
                {wartosc(kot4)}
            </button>

            <h3>{odpowiedz}</h3>
        </div>
    );
}

export default Question;
