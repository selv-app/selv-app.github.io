(function () {
  const THEMES = {
    royal: {
      "--bg": "#f3f0fc",
      "--surface": "#ffffff",
      "--text": "#1a1333",
      "--muted": "#5a5178",
      "--accent": "#7c3aed",
      "--link": "#5b21b6",
      "--button": "#6d28d9",
      "--on-button": "#ffffff",
      "--good": "#c4b5fd",
      "--line": "rgb(26 19 51 / 0.09)",
      "--glow": "rgb(109 40 217 / 0.11)",
    },
    "royal-deep": {
      "--bg": "#2c2152",
      "--surface": "#3a2f66",
      "--text": "#f5f1ff",
      "--muted": "#c4b8e8",
      "--accent": "#c4b5fd",
      "--link": "#e9d5ff",
      "--button": "#8b5cf6",
      "--on-button": "#1a1333",
      "--good": "#a78bfa",
      "--line": "rgb(255 255 255 / 0.1)",
      "--glow": "rgb(139 92 246 / 0.22)",
    },
    lavender: {
      "--bg": "#faf8ff",
      "--surface": "#ffffff",
      "--text": "#2d2640",
      "--muted": "#736b8a",
      "--accent": "#9f7aea",
      "--link": "#805ad5",
      "--button": "#805ad5",
      "--on-button": "#ffffff",
      "--good": "#d6bcfa",
      "--line": "rgb(45 38 64 / 0.07)",
      "--glow": "rgb(159 122 234 / 0.08)",
    },
    paper: {
      "--bg": "#faf9f7",
      "--surface": "#ffffff",
      "--text": "#252229",
      "--muted": "#6b656e",
      "--accent": "#8b5cf6",
      "--link": "#6d28d9",
      "--button": "#7c3aed",
      "--on-button": "#ffffff",
      "--good": "#c4b5fd",
      "--line": "rgb(37 34 41 / 0.08)",
      "--glow": "rgb(124 58 237 / 0.05)",
    },
    dusk: {
      "--bg": "#eeeaf8",
      "--surface": "#ffffff",
      "--text": "#221a3c",
      "--muted": "#635a7d",
      "--accent": "#b45309",
      "--link": "#92400e",
      "--button": "#a16207",
      "--on-button": "#ffffff",
      "--good": "#fbbf24",
      "--line": "rgb(34 26 60 / 0.08)",
      "--glow": "rgb(124 58 237 / 0.09)",
    },
  };

  const key = new URLSearchParams(window.location.search).get("theme");
  const tokens = THEMES[key];
  if (!tokens) return;

  const root = document.documentElement;
  for (const [name, value] of Object.entries(tokens)) {
    root.style.setProperty(name, value);
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta && tokens["--bg"]) meta.setAttribute("content", tokens["--bg"].replace(/\s+/g, ""));
})();