// Hero demo: types a sample note left to right, as if someone were typing it, then shows it
// tidied the way the app does. Decorative only; without JavaScript, or with reduced motion,
// the first example is shown as plain text.
(() => {
  const demo = document.querySelector("[data-demo]");
  if (!demo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Each tidy result matches the app (these notes are test cases in shared/test-vectors/tidy.json).
  const examples = [
    {
      day: "Wed, Dec 16", mood: "Good", moodKey: "good",
      text: "Finished my morning workout. Replied to Lucy about the updated client rates. Skipped lunch again. Tomorrow I'll prep lunch the night before.",
      well: ["Finished my morning workout", "Replied to Lucy about the updated client rates"],
      notWell: ["Skipped lunch again"],
      improve: ["Tomorrow I'll prep lunch the night before"],
    },
    {
      day: "Thu, Dec 17", mood: "Great", moodKey: "great",
      text: "Biked 25 km in under an hour. Bought a new pair of running shoes. Stayed up too late scrolling. Tomorrow I'll put my phone away by 10.",
      well: ["Biked 25 km in under an hour", "Bought a new pair of running shoes"],
      notWell: ["Stayed up too late scrolling"],
      improve: ["Tomorrow I'll put my phone away by 10"],
    },
    {
      day: "Fri, Dec 18", mood: "Okay", moodKey: "okay",
      text: "Finished setting up an AI agent to automate my work email. Felt rushed all afternoon. Next time I'll block an hour for deep work.",
      well: ["Finished setting up an AI agent to automate my work email"],
      notWell: ["Felt rushed all afternoon"],
      improve: ["Next time I'll block an hour for deep work"],
    },
  ];

  const typed = demo.querySelector("[data-typed]");
  const submit = demo.querySelector("[data-submit]");
  const note = demo.querySelector("[data-note]");
  const day = demo.querySelector("[data-day]");
  const mood = demo.querySelector("[data-mood]");
  const lists = {};
  for (const ul of demo.querySelectorAll("[data-list]")) lists[ul.dataset.list] = ul;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // A human-ish rhythm: quick letters, a beat after punctuation.
  const delay = (ch) => (/[.!?]/.test(ch) ? 320 : ch === "," ? 180 : ch === " " ? 60 : 30 + Math.random() * 50);

  async function type(text) {
    typed.textContent = "";
    for (const ch of text) {
      typed.textContent += ch;
      await sleep(delay(ch));
    }
  }

  function show(example) {
    mood.textContent = example.mood;
    mood.dataset.mood = example.moodKey;
    for (const [key, ul] of Object.entries(lists)) {
      ul.replaceChildren(...example[key].map((text) => Object.assign(document.createElement("li"), { textContent: text })));
    }
  }

  async function run() {
    for (let i = 0; ; i = (i + 1) % examples.length) {
      const example = examples[i];
      note.classList.add("is-waiting");
      day.textContent = example.day;
      demo.classList.add("is-typing");
      typed.textContent = "";
      await sleep(700);
      await type(example.text);
      await sleep(450);
      demo.classList.remove("is-typing");
      submit.classList.add("is-pressed");
      await sleep(220);
      submit.classList.remove("is-pressed");
      show(example);
      note.classList.remove("is-waiting");
      await sleep(5500);
    }
  }

  run();
})();
