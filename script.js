const lines = [
  "My baby girl ♥️",
  "",
  "I love you —",
  "and I will love you till the very last breath of my life,",
  "and even beyond that.",
  "",
  "I see our beautiful future together:",
  "a happy family,",
  "a peaceful home,",
  "two lovely kids,",
  "and countless moments of love, laughter, and growth. 😍",
  "",
  "I don’t want this marriage to live only in my imagination.",
  "I want us to work together,",
  "walk together,",
  "and choose each other —",
  "right here, in the real world 🌍",
  "",
  "There is so much I want to say…",
  "but for now, let me say this:",
  "",
  "From the core of my heart 🫀",
  "From the aorta of my heart 💘",
  "From the arteries of my heart 😚",
  "From every single cell of my body 💖",
  "",
  "I love you, my future wife ♥️",
  "",
  "If you truly want to marry me 🫴",
  "then open your phone dialer and call me at:",
  "",
  "+91 8373038184",
  "",
  "Forever yours,",
  "Your hubby 😁"
];

let index = 0;

const lineTyping = setInterval(() => {
  if (index < lines.length) {
    message.innerHTML += lines[index] + "<br><br>";
    index++;
  } else {
    clearInterval(lineTyping);
    callBtn.style.display = "inline-block";
  }
}, 300);
