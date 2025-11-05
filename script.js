const images = document.querySelectorAll(".carousel img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let current = 0;

function showImage(index) {
  images.forEach((img) => img.classList.remove("active"));
  images[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  current = (current + 1) % images.length;
  showImage(current);
});

prevBtn.addEventListener("click", () => {
  current = (current - 1 + images.length) % images.length;
  showImage(current);
});
setInterval(() => {
  current = (current + 1) % images.length;
  showImage(current);
}, 3000);