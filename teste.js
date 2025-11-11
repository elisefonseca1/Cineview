const movies = [
  { title: "Homem-Aranha: Sem volta para casa", img: "img/Official Poster Spiderman - No Way Home 🕷❤️.jpg", rating: 8.5, overview: "Peter Parker enfrenta as consequências de ter sua identidade revelada enquanto tenta consertar tudo com a ajuda do Doutor Estranho." },
  { title: "Avatar", img: "https://i.pinimg.com/1200x/67/4e/b6/674eb674005d93f4d683cee78b7751ce.jpg", rating: 9.0, overview: "Um ex-fuzileiro naval participa de um programa em Pandora e descobre um novo mundo e seu próprio destino." },
  { title: "Vingadores: Ultimato", img: "https://i.pinimg.com/736x/3c/6e/b8/3c6eb8bfd36508575053dfbb02c08e1d.jpg", rating: 9.5, overview: "Os Vingadores se unem pela última vez para reverter o estalo de Thanos e restaurar o equilíbrio do universo." },
  { title: "Interestelar", img: "img/Interstellar.jpg", rating: 9.4, overview: "Um grupo de astronautas viaja por um buraco de minhoca em busca de um novo lar para a humanidade." },
  { title: "Wicked", img: "img/Wicked Movie (@wickedmovie) • Fotos e vídeos do Instagram.jpg", rating: 8.2, overview: "A história não contada das bruxas de Oz, revelando amizade, rivalidade e destino." },
  { title: "F1", img: "img/F1 BRAD PITT WALLPAPER.jpg", rating: 8.7, overview: "Um drama intenso sobre velocidade, rivalidade e superação no mundo da Fórmula 1." },
  { title: "Gente Grande", img: "img/gente grande.jpg", rating: 7.3, overview: "Amigos de infância se reúnem após anos e descobrem que crescer não significa deixar de se divertir." },
  { title: "O Menino do Pijama Listrado", img: "img/O Menino do Pijama Listrado _ Filme • Guerra - Thriller.jpg", rating: 9.1, overview: "A amizade entre dois meninos em lados opostos de um campo de concentração muda suas vidas para sempre." },
  { title: "Até o Último Homem", img: "img/até o ultimo homem.jpg", rating: 9.0, overview: "A história real de um soldado que salvou dezenas de vidas sem disparar um único tiro." },
  { title: "Truque de Mestre", img: "https://i.pinimg.com/1200x/14/83/22/14832242937e2a27f3dff93c9b06bcc8.jpg", rating: 8.3, overview: "Mágicos talentosos realizam roubos espetaculares enquanto são perseguidos pelo FBI." },
  { title: "Telefone Preto", img: "https://i.pinimg.com/1200x/5a/b8/36/5ab83664e5d009b5e2ce1b37c08ebe85.jpg", rating: 7.8, overview: "Um menino sequestrado encontra um telefone que o conecta às vítimas anteriores do assassino." },
  { title: "Ainda Estou Aqui", img: "https://i.pinimg.com/736x/19/79/38/197938d8216e593dd49daf2d5815cd8c.jpg", rating: 8.1, overview: "Um retrato emocionante sobre amor, perda e coragem diante da dor." },
  { title: "Velozes e Furiosos 7", img: "https://i.pinimg.com/1200x/7c/f2/9d/7cf29d3079f7fe0195342878ae78fe33.jpg", rating: 8.6, overview: "Dom e sua equipe enfrentam novos inimigos em uma corrida contra o tempo e a vingança." },
  { title: "Enrolados", img: "https://i.pinimg.com/736x/ae/7b/e5/ae7be55ea6074a6adf7f23c89f1f82c2.jpg", rating: 8.0, overview: "Rapunzel embarca em uma aventura mágica com um ladrão encantador e um camaleão esperto." }
];

const movieContainer = document.getElementById("movie-container");
const search = document.getElementById("search");
const showFavorites = document.getElementById("show-favorites");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let showingFavorites = false;

function showMovies(list) {
  movieContainer.innerHTML = "";
  list.forEach(movie => {
    const movieEl = document.createElement("div");
    movieEl.classList.add("movie");

    const ratingClass = movie.rating >= 8 ? "green" : movie.rating >= 7 ? "orange" : "red";

    movieEl.innerHTML = `
      <img src="${movie.img}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <span class="rating ${ratingClass}">${movie.rating}</span>
      </div>
      <button class="favorite-btn">🌟</button>
      <div class="overview">
        <h3>${movie.title}</h3>
        <p>${movie.overview}</p>
      </div>
    `;

    const favBtn = movieEl.querySelector(".favorite-btn");
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(movie);
      favBtn.style.background = isFavorite(movie) ? "gold" : "rgba(255,255,255,0.2)";
    });

    if (isFavorite(movie)) favBtn.style.background = "gold";
    movieContainer.appendChild(movieEl);
  });
}

function isFavorite(movie) {
  return favorites.some(f => f.title === movie.title);
}

function toggleFavorite(movie) {
  if (isFavorite(movie)) {
    favorites = favorites.filter(f => f.title !== movie.title);
  } else {
    favorites.push(movie);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  if (showingFavorites) showMovies(favorites);
}

search.addEventListener("input", () => {
  const term = search.value.toLowerCase();
  const filtered = movies.filter(m => m.title.toLowerCase().includes(term));
  showMovies(filtered);
});

showFavorites.addEventListener("click", () => {
  showingFavorites = !showingFavorites;
  showFavorites.textContent = showingFavorites ? " Todos 🎬🍿" : " Favoritos 🌟";
  showMovies(showingFavorites ? favorites : movies);
});

showMovies(movies);

document.getElementById("fav-link").addEventListener("click", () => {
  alert("Aqui serão mostrados seus filmes salvos!");
});

