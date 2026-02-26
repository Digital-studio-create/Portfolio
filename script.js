const hero = document.getElementById("hero");
const portfolio = document.getElementById("portfolio");
const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".dots span");
const sound = document.getElementById("slideSound");

let index = 0;
let countersAnimated = false;   // prevent repeat animation

function startPortfolio(){
  hero.classList.add("fade");
  portfolio.style.display="block";
  playSound();
  showReveal();
  updateDots();
}

function next(){
  if(index < 3){
    index++;
    slide();
  }
}

function prev(){
  if(index > 0){
    index--;
    slide();
  }
}

function goHome(){
  index = 0;
  slider.style.transform = `translateX(0)`;
  portfolio.style.display = "none";
  hero.classList.remove("fade");
  countersAnimated = false;  // reset when going home
  playSound();
}

function goTo(i){
  index = i;
  slide();
}

function slide(){
  slider.style.transform = `translateX(-${index * 100}vw)`;
  playSound();
  showReveal();
  updateDots();

  // 👉 If your stats panel is panel 3 (adjust index if needed)
  if(index === 3 && !countersAnimated){
    animateCounters();
    countersAnimated = true;
  }
}

function playSound(){
  if(sound){
    sound.currentTime = 0;
    sound.play();
  }
}

function updateDots(){
  dots.forEach(dot => dot.classList.remove("active"));
  if(dots[index]) dots[index].classList.add("active");
}

/* Reveal Animation */
function showReveal(){
  setTimeout(()=>{
    document.querySelectorAll(".reveal, .service-card")
    .forEach(el=>{
      el.classList.add("show");
    });
  },200);
}

/* Swipe Support */
let startX = 0;

slider.addEventListener("touchstart", e=>{
  startX = e.touches[0].clientX;
});

slider.addEventListener("touchend", e=>{
  let endX = e.changedTouches[0].clientX;

  if(startX - endX > 50) next();
  if(endX - startX > 50) prev();
});

/* COUNTER ANIMATION */
function animateCounters() {
  const counters = document.querySelectorAll('.counter');

  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const duration = 1500; // 1.5 seconds
    const increment = target / (duration / 16);

    function updateCounter() {
      count += increment;

      if (count < target) {
        counter.innerText = Math.floor(count).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        counter.innerText = target.toLocaleString();
      }
    }

    updateCounter();
  });
}