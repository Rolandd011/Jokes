const output = document.getElementById("output");
const fetchBtn = document.getElementById("fetchBtn");
const newFetchBtn = document.getElementById("newFetchBtn");
const modeSelect = document.getElementById("mode");
const inputValue = document.getElementById("inputValue");

async function fetchJoke() {
  const mode = modeSelect.value;
  const val = inputValue.value.trim();
  let url = "";

  if (mode === "random") {
    url = "https://v2.jokeapi.dev/joke/Any";
  } else if (mode === "id") {
    url = `https://v2.jokeapi.dev/joke/Any?idRange=${encodeURIComponent(val)}`;
  } else if (mode === "category") {
    url = `https://v2.jokeapi.dev/joke/${encodeURIComponent(val)}`;
  }

  output.innerHTML = "<p class='loading'>Betöltés...</p>";

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Hiba a lekérésnél");
    const data = await res.json();
    renderJoke(data);
  } catch (err) {
    output.innerHTML = `<p style="color:red; text-align:center;">Hiba: ${err.message}</p>`;
  }
}

function renderJoke(data) {
  output.innerHTML = "";

  if (data.error) {
    output.innerHTML = `<p style="color:red; text-align:center;">Hiba: ${data.message || "Ismeretlen hiba"}</p>`;
    return;
  }

  if (data.type === "single") {
    output.innerHTML = `<p>${data.joke}</p>`;
  } else if (data.type === "twopart") {
    output.innerHTML = `<p><strong>${data.setup}</strong><br>— ${data.delivery}</p>`;
  }
}

fetchBtn.addEventListener("click", fetchJoke);
newFetchBtn.addEventListener("click", fetchJoke);
