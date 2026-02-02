const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 260 - 130;
  const y = Math.random() * 140 - 70;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      flex-direction:column;
      background:linear-gradient(135deg,#ff9a9e,#fad0c4);
      font-family:Arial, sans-serif;
      text-align:center;
      padding:30px;
    ">
      <h1 style="color:white;font-size:42px;margin-bottom:20px;">
        Happy Valentine’s, Tatouza 💖
      </h1>

      <p style="
        color:white;
        font-size:20px;
        max-width:500px;
        line-height:1.6;
      ">
        I don’t say this enough, but you mean more to me than you’ll ever know.<br><br>
        You make my days lighter, my bad moments easier, and my good moments even better.
        Being with you feels like home, and choosing you is the easiest “yes” I make every day.<br><br>
        I love you — today, tomorrow, and in all the little moments in between ❤️
      </p>
    </div>
  `;
});
