// Example under the steps: types a sample note left to right, as if someone were typing it, then shows it
// saved as written, with a mood and a line for tomorrow. Decorative only; without JavaScript, or with reduced motion,
// the first example is shown as plain text.
(() => {
  const demo = document.querySelector("[data-demo]");
  if (!demo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const examples = [
    {
      day: "Wed, Dec 16", mood: "Good", moodKey: "good",
      text: "Finished my morning workout and replied to Lucy about the updated client rates. Skipped lunch again.",
      tomorrow: "Prep lunch tonight",
    },
    {
      day: "Thu, Dec 17", mood: "Great", moodKey: "great",
      text: "Biked 25 km in under an hour and bought new running shoes. Stayed up too late scrolling, though.",
      tomorrow: "Phone away by 10",
    },
    {
      day: "Fri, Dec 18", mood: "Okay", moodKey: "okay",
      text: "Felt rushed all afternoon, but dinner with Ana was lovely. We should do that more often.",
      tomorrow: "Block an hour for deep work",
    },
  ];

  const typed = demo.querySelector("[data-typed]");
  const submit = demo.querySelector("[data-submit]");
  const note = demo.querySelector("[data-note]");
  const day = demo.querySelector("[data-day]");
  const mood = demo.querySelector("[data-mood]");
  const text = demo.querySelector("[data-text]");
  const tomorrow = demo.querySelector("[data-tomorrow]");

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // A human-ish rhythm: quick letters, a beat after punctuation.
  const delay = (ch) => (/[.!?]/.test(ch) ? 320 : ch === "," ? 180 : ch === " " ? 60 : 30 + Math.random() * 50);

  async function type(target, words) {
    target.textContent = "";
    for (const ch of words) {
      target.textContent += ch;
      await sleep(delay(ch));
    }
  }

  function show(example) {
    mood.textContent = example.mood;
    mood.dataset.mood = example.moodKey;
    text.textContent = example.text;
    tomorrow.textContent = "";
  }

  async function run() {
    for (let i = 0; ; i = (i + 1) % examples.length) {
      const example = examples[i];
      note.classList.add("is-waiting");
      day.textContent = example.day;
      demo.classList.add("is-typing");
      typed.textContent = "";
      await sleep(700);
      await type(typed, example.text);
      await sleep(450);
      demo.classList.remove("is-typing");
      submit.classList.add("is-pressed");
      await sleep(220);
      submit.classList.remove("is-pressed");
      show(example);
      note.classList.remove("is-waiting");
      await sleep(900);
      await type(tomorrow, example.tomorrow);
      await sleep(5500);
    }
  }

  run();
})();
