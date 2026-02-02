const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.transform = `translate(${Math.random()*200-100}px, ${Math.random()*100-50}px)`;
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = "<h1 style='text-align:center;margin-top:40vh;'>YAAAY Tatouza 💖</h1>";
});
