const promoImages = [
  "promo 1.png",
  "promo 2.png",
  "promo 3.png"
];

let currentIndex = 0;
const promoImageDiv = document.getElementById("promoImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateImage() {
  const imgSrc = "../asset/" + promoImages[currentIndex];
  promoImageDiv.innerHTML = `<img src="${imgSrc}" alt="Promo ${currentIndex + 1}" />`;
}

function nextImage() {
  currentIndex = (currentIndex + 1) % promoImages.length;
  updateImage();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + promoImages.length) % promoImages.length;
  updateImage();
}

let autoSlide = setInterval(nextImage, 5000);

function resetTimer() {
  clearInterval(autoSlide);
  autoSlide = setInterval(nextImage, 5000);
}

prevBtn.addEventListener("click", () => {
  prevImage();
  resetTimer();
});

nextBtn.addEventListener("click", () => {
  nextImage();
  resetTimer();
});

updateImage();