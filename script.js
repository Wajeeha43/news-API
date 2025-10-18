const apiKey = "4120a85b60e94c50955ae99503b9ce52"; // 👉 replace with your NewsAPI.org key
const newsContainer = document.getElementById("newsContainer");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

// Default load (Top headlines)
window.addEventListener("load", () => {
  fetchNews("latest");
});

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) fetchNews(query);
});

// Fetch news function
async function fetchNews(query) {
  newsContainer.innerHTML = "<p>Loading news...</p>";

  try {
    const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&pageSize=9&apiKey=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.articles.length === 0) {
      newsContainer.innerHTML = "<p>No news found. Try another keyword.</p>";
      return;
    }

    newsContainer.innerHTML = data.articles
      .map(
        (article) => `
      <div class="news-card">
        <img src="${article.urlToImage || 'https://via.placeholder.com/400x200'}" alt="News Image">
        <h3>${article.title}</h3>
        <p>${article.description || "No description available."}</p>
        <a href="${article.url}" target="_blank">Read More →</a>
      </div>
    `
      )
      .join("");
  } catch (error) {
    newsContainer.innerHTML = "<p>Error loading news. Please try again later.</p>";
    console.error(error);
  }
}
