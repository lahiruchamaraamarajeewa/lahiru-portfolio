AOS.init({
  duration: 1000,
  once: true
});

var typed = new Typed("#typed", {
  strings: [
    "IT Undergraduate",
    "UI/UX Designer",
    "Web Developer",
    "Technology Operations Learner",
    "IT Management Student"
  ],
  typeSpeed: 65,
  backSpeed: 40,
  loop: true
});

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

window.onscroll = function () {
  const topBtn = document.getElementById("topBtn");

  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.querySelector(".contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been submitted.");
});