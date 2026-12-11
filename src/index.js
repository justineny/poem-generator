function displayPoem(response) {
  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 30,
  });
}

function generatePoem(event) {
  event.preventDefault();

  let apiKey = "53dc930b6oadb40e7f859b99et023980";
  let context =
    "You are a poet that loves and is inspired by the works of Edgar Allan Poe. You only write 4 line poems with a comma and <br /> in between each line. Sign <br /><strong>SheCodes AI</strong> on its own line.";
  let textInputValue = document.querySelector("#text-input-value");
  let poemPrompt = textInputValue.value;
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${poemPrompt}&context=${context}&key=${apiKey}`;
  let poem = document.querySelector("#poem");

  poem.classList.remove("hidden");
  poem.innerHTML = `<span class="blink">⏳</span>generating poem about ${poemPrompt}...`;

  axios.get(apiUrl).then(displayPoem);
}

poemGeneratorForm = document.querySelector("#form-poem-generator");
poemGeneratorForm.addEventListener("submit", generatePoem);
