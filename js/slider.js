let slideIndex = 1;
let slideTimer;

showSlides(slideIndex);
startAutoSlide();

function startAutoSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(function () {
    showSlides((slideIndex += 1));
  }, 5000);
}

function plusSlide() {
  showSlides((slideIndex += 1));
  startAutoSlide();
}

function minusSlide() {
  showSlides((slideIndex -= 1));
  startAutoSlide();
}

function currentSlide(n) {
  showSlides((slideIndex = n));
  startAutoSlide();
}

function showSlides(n) {
  let slides = document.getElementsByClassName("item");
  let dots = document.getElementsByClassName("dot");

  if (slides.length === 0) {
    return;
  }

  if (n > slides.length) {
    slideIndex = 1;
  }

  if (n < 1) {
    slideIndex = slides.length;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";

  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].classList.add("active");
  }
}