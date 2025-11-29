document.addEventListener("DOMContentLoaded", () => {

  async function buscarPokemon() {
    const pokemonName = document.getElementById('Nombre').value.toLowerCase();

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

      if (!response.ok) {
        throw new Error("Pokémon no encontrado");
      }

      const data = await response.json();

      mostrarPokedex(data);

    } catch (error) {
      document.getElementById("pokedexData").innerHTML =
        `<p style="color:red;">${error.message}</p>`;
    }
  }

  function mostrarPokedex(p) {
    const imagen = p.sprites.front_default;
    const nombre = p.name.toUpperCase();
    const tipos = p.types.map(t => t.type.name);
    const altura = p.height / 10;
    const peso = p.weight / 10;

    let statsHTML = "";
      p.stats.forEach(s => {
        const stat = s.base_stat;
        const porcentaje = Math.min(stat, 150); // Máximo visual
        const color = colorStat(s.stat.name);

  statsHTML += `
    <div class="stat-row">
      <div class="stat-name">${s.stat.name}: ${stat}</div>
      <div class="stat-bar-container">
        <div class="stat-bar" style="width: ${porcentaje}px; background:${color}"></div>
      </div>
    </div>
  `;
});


    let tiposHTML = "";
    tipos.forEach(t => {
      tiposHTML += `<span style="background:${colorTipo(t)}">${t}</span>`;
    });

    document.getElementById("pokedexData").innerHTML = `
      <div class="pokedex">
        <img src="${imagen}" class="pokemon-img">

        <h2>${nombre}</h2>

        <div class="types">${tiposHTML}</div>

        <p>Altura: ${altura} m</p>
        <p>Peso: ${peso} kg</p>

    <h3>Stats</h3>
    <div class="stats-table">
    ${statsHTML}
    </div>


    `;
  }

  // Colores bonitos para cada tipo
  function colorTipo(tipo) {
    const colores = {
      fire: "#F08030",
      water: "#6890F0",
      grass: "#78C850",
      electric: "#F8D030",
      ice: "#98D8D8",
      fighting: "#C03028",
      poison: "#A040A0",
      ground: "#E0C068",
      flying: "#A890F0",
      psychic: "#F85888",
      bug: "#A8B820",
      rock: "#B8A038",
      ghost: "#705898",
      dark: "#705848",
      dragon: "#7038F8",
      steel: "#B8B8D0",
      fairy: "#F0B6BC",
      normal: "#A8A878"
    };

    return colores[tipo] || "#000";
  }

  function colorStat(stat) {
  const colors = {
    hp: "#ff5959",
    attack: "#f5ac78",
    defense: "#fae078",
    "special-attack": "#9db7f5",
    "special-defense": "#a7db8d",
    speed: "#fa92b2"
  };

  return colors[stat] || "#888";
}


  window.buscarPokemon = buscarPokemon;

});
