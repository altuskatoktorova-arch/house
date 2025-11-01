const wrapper = document.querySelector(".horizontal-wrapper");
const horizontal = document.querySelector(".horizontal");
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;
let inHorizontal = false;

window.addEventListener("wheel", (e) => {
  const rect = wrapper.getBoundingClientRect();

  // Проверяем, видим ли блок слайдов
  if (rect.top <= 0 && rect.bottom > window.innerHeight) {
    inHorizontal = true;
  } else {
    inHorizontal = false;
  }

  

  if (inHorizontal) {
    e.preventDefault();

    if (e.deltaY > 0 && currentSlide < slides.length - 1) {
      currentSlide++;
    } else if (e.deltaY < 0 && currentSlide > 0) {
      currentSlide--;
    }

    horizontal.style.transform = `translateX(-${currentSlide * 100}vw)`;
  }
}, { passive: false });




