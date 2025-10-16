// Import Functions & Modules
import { JokeSection } from "../components/JokeSection/JokeSection.js";
import { Joke } from "../components/Joke/Joke.js";

console.clear();

// Declare root Element
const root = document.body;

// Assemble DOM for joke section
const jokeSection = JokeSection();
root.append(jokeSection);

function renderJoke(joke) {
  // Clear the joke section
  // Create a new joke DOM element and append it to joke section
  const newJoke = Joke(joke);

  jokeSection.append(newJoke);
}

async function fetchJokeData() {
  console.log("Local A");

  jokeSection.innerHTML = "";

  const response = await fetch("https://example-apis.vercel.app/api/bad-jokes");

  console.log("Local B");

  const data = await response.json();

  console.log("Local C");

  data.forEach((joke) => {
    renderJoke(joke.joke);
  });
}

console.log("Global A");
fetchJokeData();
console.log("Global B");

// Promise: Platzhalter für zukünftige Werte
// async + await: teile einer Funktion aufsplitten + aufschieben
