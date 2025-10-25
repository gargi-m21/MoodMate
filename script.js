function showMood(mood) {
  let quotes = {
    happy: [
      "Keep shining — your smile is contagious 🌞",
      "Happiness looks good on you!",
    ],
    sad: [
      "It’s okay to feel low sometimes — brighter days are coming 🌈",
      "You’re stronger than you think 💪",
    ],
    angry: [
      "Breathe in… Breathe out… You’ve got this 😌",
      "Don’t let anger steal your peace ✨",
    ],
    tired: [
      "Rest isn’t a waste of time — it’s how you recover 💤",
      "Pause, breathe, and try again tomorrow 🌙",
    ],
    stressed: [
      "You’ve handled so much already — you can handle this too 🌻",
      "Take one thing at a time, not the whole world 🌎",
    ],
  };

  let resultDiv = document.getElementById("result");
  let randomQuote = quotes[mood][Math.floor(Math.random() * quotes[mood].length)];
  resultDiv.innerHTML = `<p>${randomQuote}</p>`;
}

function resetMood() {
  document.getElementById("result").innerHTML = "";
}

