function RandomCat(onKotPobrany) {

    function pobierzKota() {
        fetch("https://api.thecatapi.com/v1/images/search?has_breeds=1", {
            method: "GET",
            headers: {
                "x-api-key": import.meta.env.VITE_CAT_API_KEY
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error");
            }
            return response.json();
        })
        .then(data => {
            const rasa = data[0].breeds?.[0];

            const nowyKot = {
                url: data[0].url,
                name: rasa?.name,
                origin: rasa?.origin,
                history: rasa?.history,
                temperament: rasa?.temperament,
                lifespan: rasa?.life_span,
                description: rasa?.description,
                id: rasa?.id,
                furLength: rasa?.breed_group
            };

            onKotPobrany(nowyKot);
        });
    }

    return pobierzKota;
}

export default RandomCat;