const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const proposalBox = document.getElementById("proposalBox");
const finalScreen = document.getElementById("finalScreen");
const message = document.getElementById("message");
const music = document.getElementById("music");
const callBtn = document.getElementById("callBtn");

const noMessages = [
  "Are you sure? 🥺",
  "Laadoo please 😭",
  "Think again ❤️",
  "My heart says YES 💔",
  "I won’t accept no 🙈"
];

let noIndex = 0;

// NO button logic
noBtn.addEventListener("click", () => {
  noBtn.innerText = noMessages[noIndex % noMessages.length];
  noIndex++;

  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  let size = parseFloat(getComputedStyle(yesBtn).fontSize);
  yesBtn.style.fontSize = (size + 4) + "px";
});

// YES button logic
yesBtn.addEventListener("click", () => {
  proposalBox.style.display = "none";
  finalScreen.style.display = "block";
  music.play();

  const text = `
My baby girl ♥️<br><br>

I love you —<br>
and I will love you till the very last breath of my life,<br>
and even beyond that.<br><br>

I see our beautiful future together:<br>
a happy family,<br>
a peaceful home,<br>
two lovely kids,<br>
and countless moments of love, laughter, and growth. 😍<br><br>

I don’t want this marriage to live only in my imagination.<br>
I want us to work together,<br>
walk together,<br>
and choose each other —<br>
right here, in the real world 🌍<br><br>

There is so much I want to say…<br>
but for now, let me say this:<br><br>

From the core of my heart 🫀<br>
From the aorta of my heart 💘<br>
From the arteries of my heart 😚<br>
From every single cell of my body 💖<br><br>

<b>"I love you, my future wife ♥️"</b><br><br>

If you truly want to marry me 🫴<br>
then open your phone dialer and call me at:<br><br>

📞 <b>+91 8373038184</b><br><br>

Forever yours,<br>
Your hubby 😁
`;

  let i = 0;
  const typing = setInterval(() => {
    message.innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(typing);
      callBtn.style.display = "inline-block";
    }
  }, 35);

  // Floating hearts
  setInterval(() => {
    const heart = document.createElement("div");
    heart.innerText = "❤️";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "24px";
    heart.style.animation = "float 4s linear";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }, 300);
});
