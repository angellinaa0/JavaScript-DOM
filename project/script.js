// POPUP (главная)
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const popup = document.getElementById("popup");

if (openBtn) {
  openBtn.onclick = () => {
    popup.style.display = "block";
  };
}

if (closeBtn) {
  closeBtn.onclick = () => {
    popup.style.display = "none";
  };
}

// клавиатура
document.addEventListener("keydown", (e) => {
  if (e.key === "t") {
    document.body.classList.toggle("dark");
  }
});


// HOVER (каталог)
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mouseover", () => {
    card.style.transform = "scale(1.2)";
  });

  card.addEventListener("mouseout", () => {
    card.style.transform = "scale(1)";
  });

  card.addEventListener("click", () => {
    alert("Описание фильма 🎬");
  });
});



// КЛАВИАТУРА (на всех страницах)
document.addEventListener("keydown", (e) => {
  if (e.key === "t") {
    document.body.classList.toggle("dark");
  }
});

// КАРТОЧКИ ФИЛЬМОВ

const movieCards = document.querySelectorAll(".movie-card");

movieCards.forEach(card => {

const moviePopup = document.getElementById("moviePopup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const closeMoviePopup = document.getElementById("closeMoviePopup");

movieCards.forEach(card => {

  card.addEventListener("click", () => {

    const title = card.querySelector("h3").textContent;

    popupTitle.textContent = title;

    popupText.textContent =
      "Описание фильма " + title + " 🎬";

    moviePopup.style.display = "block";

  });

});

closeMoviePopup.onclick = () => {
  moviePopup.style.display = "none";
};
});



// РЕГИСТРАЦИЯ

const registerBtn = document.getElementById("registerBtn");

if (registerBtn) {

  registerBtn.onclick = () => {

    const username =
      document.getElementById("username").value;

    const email =
      document.getElementById("email").value;

    const password =
      document.getElementById("password").value;

    const message =
      document.getElementById("registerMessage");

    // ПУСТЫЕ ПОЛЯ

    if (
      username === "" ||
      email === "" ||
      password === ""
    ) {

      message.textContent =
        "Заполните все поля ❌";

      message.style.color = "red";

      return;
    }

    // EMAIL

    if (!email.includes("@")) {

      message.textContent =
        "Некорректный email ❌";

      message.style.color = "red";

      return;
    }

    // ПАРОЛЬ

    if (password.length < 6) {

      message.textContent =
        "Слишком простой пароль, нужно не менее 6 символов ❌";

      message.style.color = "red";

      return;
    }

    // УСПЕХ

    message.textContent =
      "Регистрация успешна ✅";

    message.style.color = "#FFD700";

  };

}