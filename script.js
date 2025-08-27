document.addEventListener('DOMContentLoaded', () => {
  // DOG API
  async function getDogImage() {
    const output = document.getElementById('dog-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://dog.ceo/api/breeds/image/random');
      const data = await res.json();
      output.innerHTML = `<img src="${data.message}" alt="Random dog" style="max-height:250px; width:auto;" />`;
    } catch {
      output.textContent = 'Error fetching dog image.';
    }
  }
  document.querySelector('#dog-api button').addEventListener('click', getDogImage);

  // CAT API
  async function getCatImage() {
    const output = document.getElementById('cat-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://api.thecatapi.com/v1/images/search');
      const data = await res.json();
      output.innerHTML = `<img src="${data[0].url}" alt="Random cat" style="max-height:250px; width:auto;" />`;
    } catch {
      output.textContent = 'Error fetching cat image.';
    }
  }
  document.querySelector('#cat-api button').addEventListener('click', getCatImage);

  // WEATHER API
  async function getWeather() {
    const output = document.getElementById('weather-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=44.98&longitude=-93.2638&hourly=temperature_2m&temperature_unit=fahrenheit&current_weather=true');
      const data = await res.json();
      const weather = data.current_weather;
      output.innerHTML = `<strong>Minneapolis</strong><br>Temp: ${weather.temperature}°F<br>Windspeed: ${weather.windspeed} mph`;
    } catch {
      output.textContent = 'Error fetching weather.';
    }
  }
  document.querySelector('#weather-api button').addEventListener('click', getWeather);

  // CURRENCY API
  async function getExchangeRates() {
    const output = document.getElementById('currency-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      const data = await res.json();
      output.innerHTML = `EUR: ${data.rates.EUR}<br>GBP: ${data.rates.GBP}<br>JPY: ${data.rates.JPY}`;
    } catch {
      output.textContent = 'Error fetching rates.';
    }
  }
  document.querySelector('#currency-api button').addEventListener('click', getExchangeRates);

  // MOVIES API
  async function getMovies() {
    const output = document.getElementById('movies-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://api.themoviedb.org/3/movie/popular?api_key=598792b69853292f72d8abc968c55698&language=en-US&page=1');
      const data = await res.json();
      const top = data.results.slice(0, 3);
      output.innerHTML = `
        <div style="display: flex; gap: 16px; align-items: flex-start;">
          ${top.map(movie =>
            `<div style="flex:1; display:flex; flex-direction:column; align-items:center;">
              <img src="https://image.tmdb.org/t/p/w200${movie.poster_path}" alt="${movie.title}" style="width:100px; height:auto; margin-bottom:8px;" />
              <div style="height:2.5em; display:flex; align-items:center; justify-content:center; text-align:center;">
                <strong>${movie.title}</strong>
              </div>
            </div>`
          ).join('')}
        </div>
      `;
    } catch {
      output.textContent = 'Error fetching movies.';
    }
  }
  document.querySelector('#movies-api button').addEventListener('click', getMovies);

  // GITHUB USER API
  async function getGitHubUser() {
    const output = document.getElementById('github-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://api.github.com/users/octocat');
      const data = await res.json();
      output.innerHTML = `<img src="${data.avatar_url}" alt="octocat" style="width:80px" /><br>Name: ${data.name}<br>Public Repos: ${data.public_repos}`;
    } catch {
      output.textContent = 'Error fetching GitHub user.';
    }
  }
  document.querySelector('#github-api button').addEventListener('click', getGitHubUser);

  // JOKE API
  async function getJoke() {
    const output = document.getElementById('joke-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://official-joke-api.appspot.com/random_joke');
      const data = await res.json();
      output.innerHTML = `${data.setup}<br><strong>${data.punchline}</strong>`;
    } catch {
      output.textContent = 'Error fetching joke.';
    }
  }
  document.querySelector('#joke-api button').addEventListener('click', getJoke);

  // PUBLIC API
  async function getPublicApiInfo() {
    const output = document.getElementById('publicapi-output');
    output.innerHTML = 'Loading...';
    try {
      const res = await fetch('https://raw.githubusercontent.com/public-apis/public-apis/master/README.md');
      const text = await res.text();
      const matches = [...text.matchAll(/\|\s*\[(.*?)\]\((.*?)\)\s*\|\s*(.*?)\s*\|/g)];
      if (!matches.length) {
        output.textContent = 'No API found.';
        return;
      }
      const pick = matches[Math.floor(Math.random() * matches.length)];
      const name = pick[1];
      const url = pick[2];
      const desc = pick[3];
      output.innerHTML = `<strong><a href="${url}" target="_blank">${name}</a></strong><br>${desc}`;
    } catch {
      output.textContent = 'Error fetching public API info.';
    }
  }
  document.querySelector('#public-api button').addEventListener('click', getPublicApiInfo);
});
