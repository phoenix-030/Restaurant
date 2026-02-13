/* ------------------------------------
   SURYA RESTAURANT – MAIN JAVASCRIPT
--------------------------------------*/


document.querySelectorAll("header ul li a").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


document.getElementById("btn1").addEventListener("click", () => {
  document.querySelector("#reservation").scrollIntoView({ behavior: "smooth" });
});


document.getElementById("btn11").addEventListener("click", () => {
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
});


document.querySelector(".btn3").addEventListener("click", () => {
  alert("More Categories Coming Soon!");
});

// -------------------------------
//   Discount Countdown Timer
// -------------------------------
function startCountdown() {
  const endDate = new Date();
  endDate.setHours(endDate.getHours() + 24); // 24 hours offer

  const dayBox = document.querySelectorAll(".ds4 h1")[0];
  const hourBox = document.querySelectorAll(".ds4 h1")[1];
  const minBox = document.querySelectorAll(".ds4 h1")[2];
  const secBox = document.querySelectorAll(".ds4 h1")[3];

  function updateTimer() {
    const now = new Date();
    const diff = endDate - now;

    if (diff <= 0) {
      dayBox.textContent = "0";
      hourBox.textContent = "00";
      minBox.textContent = "00";
      secBox.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    dayBox.textContent = days;
    hourBox.textContent = hours.toString().padStart(2, "0");
    minBox.textContent = minutes.toString().padStart(2, "0");
    secBox.textContent = seconds.toString().padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}
startCountdown();

// -------------------------------
//   Reservation Form Validation
// -------------------------------
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputs = form.querySelectorAll("input, select");
  let valid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      valid = false;
      input.style.border = "2px solid red";
    } else {
      input.style.border = "1px solid #ccc";
    }
  });

  if (!valid) {
    alert("Please fill all fields!");
    return;
  }

  alert ( "Table Reserved Successfully!");
  form.reset();
});

// -------------------------------
// Mobile menu toggle (Optional)
// -------------------------------
const header = document.querySelector("header");
const menuBtn = document.getElementById("menu-btn");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    header.classList.toggle("open");
  });
}
