// --- Carousel Logic ---

let slideIndex = 1;
showSlides(slideIndex);
//AUTOMATIC SLIDE CHANGE EVERY 4 SECONDS
let autoSlide = setInterval(() => {
    plusSlides(1);
}, 4000);


//DOTS AND MANUAL CONTROL FUNCTIONS
function currentSlide(n) {
  clearInterval(autoSlide); 
  showSlides(slideIndex = n);
 
  autoSlide = setInterval(() => { plusSlides(1); }, 4000);
}

//FUNCTION TO CHANGE SLIDES
function plusSlides(n) {
  showSlides(slideIndex += n);
}

//FUNCTION TO DISPLAY SLIDES
function showSlides(n) {
  let i;
  let slides = document.querySelectorAll(".carousel-slides img");
  let dots = document.querySelectorAll(".dot");
  
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  
  // Hide all slides and remove active class from dots
  for (i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  
  // Show the current slide and add active class to the corresponding dot
  slides[slideIndex-1].classList.add("active");
  dots[slideIndex-1].classList.add("active");
}

