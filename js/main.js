const btnDarkMode = document.querySelector(".dark-mode-btn");

// 1. Проверка темной темы на уровне системных настроек
if (
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches
) {
  addDarkMode();
}

// 2. Проверка темной темы в localStorage
if (localStorage.getItem("darkMode") === "dark") {
  addDarkMode();
} else if (localStorage.getItem("darkMode") === "light") {
  removeDarkMode();
} 


// Если меняются системные настройки, меняем тему
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (event) => {
    const newColorScheme = event.matches ? "dark" : "light";

    if (newColorScheme === "dark") {
      addDarkMode();
      saveDarkMode;
    } else {
      removeDarkMode();
      saveLightMode;
    }
  });

// Включение ночного режима по кнопке
btnDarkMode.onclick = function () {
    const isDark = document.body.classList.toggle("dark");
    btnDarkMode.classList.toggle("dark-mode-btn--active", isDark);
    
    // Сохраняем тему
    localStorage.setItem("darkMode", isDark ? "dark" : "light");
};

// Добавляем темную тему
function addDarkMode() {
    btnDarkMode.classList.add("dark-mode-btn--active");
    document.body.classList.add("dark");
}

// Убираем темную тему
function removeDarkMode() {
    btnDarkMode.classList.remove("dark-mode-btn--active");
    document.body.classList.remove("dark");
}
