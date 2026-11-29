import {message} from "./sweetalert.js";

// theme-mode
const mode = document.documentElement.dataset;
const preferDarkMode = matchMedia("(prefers-color-scheme: dark)").matches;
const themeBtn = document.querySelector(".js-theme-btn");

mode.theme = localStorage.getItem("theme")?? (preferDarkMode? "dark": "light");

themeBtn.addEventListener("click", () => {
    mode.theme = mode.theme === "light"? "dark": "light";
    localStorage.setItem("theme", mode.theme);
});

// js-nav-link
document.addEventListener("click", e => {
    const currentActive = document.querySelector(".js-nav-link.active");
    if (currentActive) currentActive.classList.remove("active");

    const link = e.target.closest(".js-nav-link");
    if (link) link.classList.add("active");
});

// menu-btn + mobile-menu
const showMenu = document.querySelector(".js-show-menu");
const mobileMenu = document.querySelector("#mobile-menu");

const setMenu = isOpen => {
    showMenu.classList.toggle("active", isOpen);
    mobileMenu.classList.toggle("active", isOpen);
    showMenu.setAttribute("aria-expanded", isOpen);
}

showMenu?.addEventListener("click", () => setMenu(!showMenu.classList.contains("active")));

mobileMenu?.addEventListener("click", e => {
    if (!e.target.closest(".js-nav-link")) return;
    setMenu(false);
});

// login-state
export const loginKey = "loginUser";
const loginLink = document.querySelector(".js-login-link");

const setLoginLink = isLogin => {
    loginLink.textContent = isLogin? "登出": "登入";
    loginLink.href = isLogin? "#": "login.html";
    loginLink.classList.toggle("logged-in", isLogin);
}

const loginLinkListener = e => {
    if (localStorage.getItem(loginKey) === null) return;

    e.preventDefault();

    localStorage.removeItem(loginKey);
    setLoginLink(false);
    message.commonMessage("已登出");
}

setLoginLink(localStorage.getItem(loginKey) !== null);

loginLink.addEventListener("click", loginLinkListener);
