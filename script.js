document.addEventListener("DOMContentLoaded", () => {
  const showMenu = document.querySelector(".show-menu");
  const hiddenMenu = document.querySelector(".hidden-menu");
  const closeButton = document.querySelector(".hidden-menu .close");

  showMenu.addEventListener("click", () => {
    hiddenMenu.style.left = "0";
    showMenu.style.display = "none";
  });

  closeButton.addEventListener("click", () => {
    hiddenMenu.style.left = "-250px";
    showMenu.style.display = "block";
  });
});

// === SLIDER ===
let currentIndex = 0;
const slidesToShow = 4;

const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

// функція оновлення позиції
function updateSlidePosition() {
  const slideWidth = slides[0].clientWidth + 10; // враховуємо gap
  const offset = -(currentIndex * slideWidth);
  track.style.transform = `translateX(${offset}px)`;
}

// наступний слайд
function nextSlide() {
  currentIndex++;
  if (currentIndex > totalSlides - slidesToShow) {
    currentIndex = 0; // повертаємось на початок
  }
  updateSlidePosition();
}

// попередній слайд
function prevSlide() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = totalSlides - slidesToShow;
  }
  updateSlidePosition();
}

// при зміні розміру вікна адаптуємось
window.addEventListener("resize", updateSlidePosition);



// === CONTACT FORM VALIDATION ===
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const errorList = document.getElementById("errorMessages");

  // === Регулярні вирази ===
  const nameRegex = /^[A-Za-zА-Яа-яЁёІіЇїЄєҐґ'-]{2,}$/; // без пробілів і цифр
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^(\+380\d{9}|0\d{9})$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorList.innerHTML = ""; // очищаємо старі помилки

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const comment = form.comment.value.trim();

    const errors = [];

    // очищаємо стилі
    form.querySelectorAll("input, textarea").forEach((el) =>
      el.classList.remove("valid", "invalid")
    );

    // === Ім’я ===
    if (!firstName) {
      errors.push("The name field is required.");
      form.firstName.classList.add("invalid");
    } else if (!nameRegex.test(firstName)) {
      errors.push(
        "Invalid first name format (only letters, apostrophes and hyphens, min 3 characters)."
      );
      form.firstName.classList.add("invalid");
    } else {
      form.firstName.classList.add("valid");
    }

    // === Прізвище ===
    if (!lastName) {
      errors.push("The last name field is required.");
      form.lastName.classList.add("invalid");
    } else if (!nameRegex.test(lastName)) {
      errors.push("Invalid last name format.");
      form.lastName.classList.add("invalid");
    } else {
      form.lastName.classList.add("valid");
    }

    // === Email ===
    if (!email) {
      errors.push("Email field is required.");
      form.email.classList.add("invalid");
    } else if (!emailRegex.test(email)) {
      errors.push("Invalid email format.");
      form.email.classList.add("invalid");
    } else {
      form.email.classList.add("valid");
    }

    // === Телефон ===
    if (!phone) {
      errors.push("The phone field is required.");
      form.phone.classList.add("invalid");
    } else if (!phoneRegex.test(phone)) {
      errors.push("Invalid Ukrainian phone number format.");
      form.phone.classList.add("invalid");
    } else {
      form.phone.classList.add("valid");
    }

    // === Коментар ===
    if (comment.length < 3) {
      errors.push("Comment must contain at least 3 characters.");
      form.comment.classList.add("invalid");
    } else {
      form.comment.classList.add("valid");
    }

    // === Вивід помилок ===
    if (errors.length > 0) {
      errors.forEach((err) => {
        const li = document.createElement("li");
        li.textContent = err;
        errorList.appendChild(li);
      });
      return;
    }

    // === Якщо все добре ===
    alert("Form submitted successfully!");
    form.reset();
    form
      .querySelectorAll("input, textarea")
      .forEach((el) => el.classList.remove("valid"));
  });
});
