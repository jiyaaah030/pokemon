fetchData();

async function fetchData() {

    try{
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const errorMessage = document.getElementById("errorMessage");
        const pokemonSprite = document.getElementById("pokemonSprite");
        const pokemonInfo = document.getElementById("pokemonInfo");
        const pokemonNameDisplay = document.getElementById("pokemonNameDisplay");
        const pokemonTypes = document.getElementById("pokemonTypes");

        // Hide previous results and errors
        errorMessage.classList.remove("show");
        pokemonSprite.style.display = "none";
        pokemonInfo.style.display = "none";

        if (!pokemonName) {
            errorMessage.textContent = "Please enter a Pokemon name! 😊";
            errorMessage.classList.add("show");
            return;
        }

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok){
            errorMessage.textContent = "Oops! Pokemon not found 😢";
            errorMessage.classList.add("show");
            return;
        }

        const data = await response.json();
        
        const sprite = data.sprites?.front_default;
        
        if (!sprite) {
            errorMessage.textContent = "This Pokemon doesn't have a sprite yet! 🐾";
            errorMessage.classList.add("show");
            return;
        }
        
        // Display the sprite
        pokemonSprite.src = sprite;
        pokemonSprite.style.display = "block";
        
        // Display Pokemon info
        pokemonNameDisplay.textContent = data.name;
        
        // Display types
        pokemonTypes.innerHTML = '';
        data.types.forEach(typeInfo => {
            const typeSpan = document.createElement('span');
            typeSpan.className = 'pokemon-type';
            typeSpan.textContent = typeInfo.type.name;
            pokemonTypes.appendChild(typeSpan);
        });
        
        pokemonInfo.style.display = "block";
        
    }
    catch(error){
        console.error(error);
        const errorMessage = document.getElementById("errorMessage");
        errorMessage.textContent = "Something went wrong! 😟";
        errorMessage.classList.add("show");
    }
}
