function generatePoem(event) {
  event.preventDefault();

  new Typewriter("#poem", {
    strings: "It was many and many a year ago",
    autoStart: true,
    delay: 30,
  });
}

poemGeneratorForm = document.querySelector("#form-poem-generator");
poemGeneratorForm.addEventListener("submit", generatePoem);
