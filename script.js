let currentIndex = 0;
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const totalSlides = images.length;

function showSlide(index) {
  if (index >= totalSlides) {
    currentIndex = 0; 
  } else if (index < 0) {
    currentIndex = totalSlides - 1; 
  } else {
    currentIndex = index;
  }
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

document.querySelector(".next").addEventListener("click", () => {
  showSlide(currentIndex + 1);
  resetAutoSlide();
});

document.querySelector(".prev").addEventListener("click", () => {
  showSlide(currentIndex - 1);
  resetAutoSlide();
});

let autoSlide = setInterval(() => {
  showSlide(currentIndex + 1);
}, 4000);

function resetAutoSlide() {
  clearInterval(autoSlide);
  autoSlide = setInterval(() => {
    showSlide(currentIndex + 1);
  }, 4000);
}

showSlide(currentIndex);

document.addEventListener("DOMContentLoaded", function() {
  const links = document.querySelectorAll(".nav-link");
  const content = document.getElementById("content");
  const slider = document.getElementById("slider");

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const url = this.getAttribute("href");

      fetch(url)
        .then(res => res.text())
        .then(data => {
          content.innerHTML = data;
          if (url.includes("datlich.html")) {
            slider.style.display = "none";
          } else {
            slider.style.display = "block";
          }
        })
        .catch(err => {
          content.innerHTML = "<p>Lỗi tải nội dung</p>";
        });
    });
  });
});
