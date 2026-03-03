const API_KEY = "4845d42c";

const input = document.querySelector(".search-zone input");
const btnSearch = document.getElementById("search-btn");
const btnFav = document.getElementById("Fav");

const zone = document.createElement("div");
document.body.appendChild(zone);

let favorites = JSON.parse(localStorage.getItem("fav")) || [];

btnSearch.addEventListener("click", searchMovies);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchMovies();
  }
});

btnFav.addEventListener("click", showFavorites);

async function searchMovies() {
  const text = input.value.trim();
  if (!text) return;

  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${text}`,
  );
  const data = await res.json();

  if (data.Response === "False") {
    zone.innerHTML = "Aucun résultat.";
    return;
  }

  displayList(data.Search);
}

function displayList(list) {
  zone.innerHTML = "";

  list.forEach((movie) => {
    const isFav = favorites.some((f) => f.imdbID === movie.imdbID);

    const div = document.createElement("div");

    div.innerHTML = `
    <img class="movie-poster" src=${movie.Poster}>
      <strong>${movie.Title}</strong> (${movie.Year})
      <br>
      <button>${isFav ? "Retirer des favoris" : "Ajouter aux favoris"}</button>
    `;

    div.querySelector("button").onclick = () => toggleFavorite(movie);

    zone.appendChild(div);
  });
}

function toggleFavorite(movie) {
  const exists = favorites.some((f) => f.imdbID === movie.imdbID);

  if (exists) {
    favorites = favorites.filter((f) => f.imdbID !== movie.imdbID);
  } else {
    favorites.push(movie);
  }

  localStorage.setItem("fav", JSON.stringify(favorites));
  showFavorites();
}

// Afficher les favoris
function showFavorites() {
  displayList(favorites);
}
