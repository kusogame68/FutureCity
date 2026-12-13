import { message } from "./sweetalert.ts";

// theme-mode
const mode = document.documentElement.dataset;
const preferDarkMode = matchMedia("(prefers-color-scheme: dark)").matches;
const themeBtn = document.querySelector<HTMLButtonElement>(".js-theme-btn");

if (!themeBtn) throw new Error("Can't find theme button.");

mode.theme = localStorage.getItem("theme") ?? (preferDarkMode ? "dark" : "light");

themeBtn.addEventListener("click", () => {
    mode.theme = mode.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", mode.theme);
});

// js-nav-link
document.addEventListener("click", (e) => {
    const currentActive = document.querySelector(".js-nav-link.active");
    if (currentActive) currentActive.classList.remove("active");

    if (!(e.target instanceof Element)) return;
    const link = e.target.closest(".js-nav-link");
    if (link) link.classList.add("active");
});

// menu-btn + mobile-menu
const showMenu = document.querySelector<HTMLButtonElement>(".js-show-menu");
const mobileMenu = document.querySelector<HTMLElement>("#mobile-menu");

if (showMenu && mobileMenu) {
    const setMenu = (isOpen: boolean): void => {
        showMenu.classList.toggle("active", isOpen);
        mobileMenu.classList.toggle("active", isOpen);
        showMenu.setAttribute("aria-expanded", String(isOpen));
    };

    showMenu.addEventListener("click", () => setMenu(!showMenu.classList.contains("active")));

    mobileMenu.addEventListener("click", (e) => {
        if (!(e.target instanceof Element) || !e.target.closest(".js-nav-link")) return;
        setMenu(false);
    });
}

// login-state
export const loginKey = "loginUser";
const loginLink = document.querySelector<HTMLAnchorElement>(".js-login-link");

if (!loginLink) throw new Error("Can't find login link.");

const setLoginLink = (isLogin: boolean): void => {
    loginLink.textContent = isLogin ? "登出" : "登入";
    loginLink.href = isLogin ? "#" : "login.html";
    loginLink.classList.toggle("logged-in", isLogin);
};

const loginLinkListener = (e: MouseEvent): void => {
    if (localStorage.getItem(loginKey) === null) return;

    e.preventDefault();

    localStorage.removeItem(loginKey);
    setLoginLink(false);
    void message.commonMessage("已登出");
};

setLoginLink(localStorage.getItem(loginKey) !== null);

loginLink.addEventListener("click", loginLinkListener);
