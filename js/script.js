// Highlight the link for the page currently open.
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.dataset.page === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

// Mobile navigation: open and close the menu button.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// Dark mode: remember the selected theme in localStorage.
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("foodCornerTheme") === "dark") {
  document.body.classList.add("dark");
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("foodCornerTheme", theme);
    themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  });
}

// Menu category filter: show only cards matching the selected category.
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll("#menuCards .food-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const chosenCategory = button.dataset.filter;
    menuCards.forEach((card) => {
      card.style.display =
        chosenCategory === "all" || card.dataset.category === chosenCategory
          ? ""
          : "none";
    });
  });
});

// FAQ accordion: show or hide the answer when its question is clicked.
document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    question.parentElement.classList.toggle("open");
  });
});

// Reservation form validation using JavaScript.
const reservationForm = document.getElementById("reservationForm");
if (reservationForm) {
  const fields = ["fullName", "email", "phone", "guests", "date", "time"];
  const showError = (fieldId, message) => {
    document.getElementById(fieldId + "Error").textContent = message;
  };

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop the browser from reloading the page.
    let isValid = true;

    fields.forEach((fieldId) => showError(fieldId, ""));
    document.getElementById("formSuccess").classList.remove("show");

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const guests = document.getElementById("guests").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (name.length < 2) {
      showError("fullName", "Please enter a name with at least 2 characters.");
      isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showError("email", "Please enter a valid email address.");
      isValid = false;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      showError("phone", "Please enter a valid phone number.");
      isValid = false;
    }
    if (!guests) {
      showError("guests", "Please choose the number of guests.");
      isValid = false;
    }
    if (!date) {
      showError("date", "Please choose a reservation date.");
      isValid = false;
    } else {
      const selectedDate = new Date(date + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        showError("date", "The reservation date cannot be in the past.");
        isValid = false;
      }
    }
    if (!time) {
      showError("time", "Please choose a reservation time.");
      isValid = false;
    }

    if (isValid) {
      document.getElementById("formSuccess").classList.add("show");
      reservationForm.reset();
    }
  });
}
