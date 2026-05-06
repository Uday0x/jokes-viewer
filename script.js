const jokeText =
  document.getElementById("jokeText");

const newJokeBtn =
  document.getElementById("newJokeBtn");

const API_URL =
  "https://api.freeapi.app/api/v1/public/randomjokes";

async function fetchJoke() {

  jokeText.innerText = "Loading Joke...";

  try {

    const response = await fetch(API_URL);

    const result = await response.json();

    const jokes =
      result.data.data;

    const randomJoke =
      jokes[Math.floor(Math.random() * jokes.length)];

    jokeText.innerText =
      randomJoke.content;

  } catch (error) {

    jokeText.innerText =
      "Failed to load joke";

    console.log(error);
  }
}
newJokeBtn.addEventListener("click", fetchJoke);

fetchJoke();