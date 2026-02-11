const API_KEY = "78aa9bcd9c7be5d5398d892ce7b54ee7"; 
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const trendingGrid = document.querySelector("#trending .movie-grid");
const searchInput = document.querySelector("#searchtab input");
const searchBtn = document.getElementById("search");
const favGrid = document.querySelector("#fav .movie-grid");

const loader = document.createElement("div");
loader.className = "loader";

function showLoader() {
  trendingGrid.innerHTML = "";
  trendingGrid.appendChild(loader);
}

function hideLoader() {
  loader.remove();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function isFavorite(id) {
  return favorites.some((fav) => fav.id === id);
}

function toggleFavorite(movie) {
  const index = favorites.findIndex((fav) => fav.id === movie.id);
  if (index > -1) {
    favorites.splice(index, 1);
    showToast("Removed from favorites ❌");
  } else {
    favorites.push(movie);
    showToast("Added to favorites ❤️");
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderFavorites();
}

function renderFavorites() {
  favGrid.innerHTML = "";
  if (favorites.length === 0) {
    favGrid.innerHTML = "<p style='color:white;'>No favorites added 💔</p>";
    return;
  }
  favorites.forEach((movie) => {
    const { title, poster_path, vote_average, release_date } = movie;
    const poster = poster_path
      ? `${IMAGE_BASE}${poster_path}`
      : "https://via.placeholder.com/180x250?text=No+Image";

    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${poster}" alt="${title}">
      <h3>${title}</h3>
      <p style="text-align:center; font-size: 0.85rem; color: var(--text-muted);">
        ⭐ ${vote_average.toFixed(1)} | 📅 ${release_date || "N/A"}
      </p>
    `;
    favGrid.appendChild(card);
  });
}

async function fetchTrendingMovies() {
  showLoader();
  try {
    const res = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    const data = await res.json();
    displayMovies(data.results);
  } catch (err) {
    console.error("Error fetching trending movies:", err);
    trendingGrid.innerHTML = "<p style='color:white;'>Failed to load trending movies 😢</p>";
  } finally {
    hideLoader();
  }
}

async function searchMovies(query) {
  showLoader();
  try {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await res.json();
    displayMovies(data.results);
  } catch (err) {
    console.error("Error searching movies:", err);
    trendingGrid.innerHTML = "<p style='color:white;'>Search failed 😢</p>";
  } finally {
    hideLoader();
  }
}

function displayMovies(movies) {
  trendingGrid.innerHTML = "";

  if (movies.length === 0) {
    trendingGrid.innerHTML = "<p style='color:white;'>No movies found 😢</p>";
    return;
  }

  movies.forEach((movie) => {
    const { title, poster_path, vote_average, release_date } = movie;
    const poster = poster_path
      ? `${IMAGE_BASE}${poster_path}`
      : "https://via.placeholder.com/180x250?text=No+Image";

    const card = document.createElement("div");
    card.className = "movie-card";

    const favBtn = document.createElement("button");
    favBtn.textContent = isFavorite(movie.id) ? "💔 Remove" : "❤️ Favorite";
    favBtn.style.cssText = `
      background-color: var(--accent);
      color: var(--bg);
      border: none;
      border-radius: 5px;
      margin: 0.5rem auto;
      padding: 0.3rem 0.5rem;
      cursor: pointer;
      display: block;
    `;

    favBtn.addEventListener("click", () => {
      toggleFavorite(movie);
      favBtn.textContent = isFavorite(movie.id) ? "💔 Remove" : "❤️ Favorite";
    });

    card.innerHTML = `
      <img src="${poster}" alt="${title}">
      <h3>${title}</h3>
      <p style="text-align:center; font-size: 0.85rem; color: var(--text-muted);">
        ⭐ ${vote_average.toFixed(1)} | 📅 ${release_date || "N/A"}
      </p>
    `;

    card.appendChild(favBtn);
    trendingGrid.appendChild(card);
  });
}

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    searchMovies(query);
  } else {
    fetchTrendingMovies();
  }
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// Theme toggle logic
const modeToggle = document.getElementById("mode");
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("theme-light");
  const isLight = document.body.classList.contains("theme-light");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  showToast(`Switched to ${isLight ? "Light" : "Dark"} Mode`);
});

window.addEventListener("DOMContentLoaded", () => {
  const theme = localStorage.getItem("theme");
  if (theme === "light") {
    document.body.classList.add("theme-light");
  }
  renderFavorites();
});

fetchTrendingMovies();
