const search = document.querySelector("[data-project-search]");
const input = search.querySelector("input");
const status = search.querySelector('[role="status"]');
const cards = [...document.querySelectorAll(".projects article")];
const language = document.documentElement.lang;

function filterProjects() {
  const query = input.value.trim().toLocaleLowerCase(language);
  const tooShort = [...query].length === 1;
  let matches = 0;

  for (const card of cards) {
    const text = card.textContent.toLocaleLowerCase(language);
    card.hidden = !tooShort && !text.includes(query);
    matches += Number(!card.hidden);
  }

  if (tooShort) {
    input.setAttribute("aria-invalid", "true");
    status.textContent = search.dataset.tooShort;
  } else {
    input.removeAttribute("aria-invalid");
    status.textContent = matches ? "" : search.dataset.noMatches;
  }
}

input.addEventListener("input", filterProjects);
search.hidden = false;
filterProjects();
