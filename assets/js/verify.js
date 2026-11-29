import {message} from "./sweetalert.js";
import {loginKey} from "./header.js";

// switch tab
const tabList = document.querySelector("[role='tablist']");
const tabs = document.querySelectorAll("[role='tab']");

const switchTab = tab => {
    tabs.forEach(item => {
        const isActive = item === tab;
        const panel = document.querySelector(`#${item.getAttribute("aria-controls")}`);

        if (!isActive) panel.reset();
        panel.querySelectorAll("p").forEach(p => p.textContent = "");

        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", isActive);
        panel.classList.toggle("d-none", !isActive);
    });
}

const tabListListener = e => {
    const tab = e.target.closest("[role='tab']");
    if (!tab) return;
    switchTab(tab);
}

tabList.addEventListener("click", tabListListener);

// debounce
const debounce = (target, key, callback, delay = 300) => {
    clearTimeout(target[key]);
    target[key] = setTimeout(callback, delay);
}

// verify
const loginForm = document.querySelector("#panel-login");
const registerForm = document.querySelector("#panel-register");
const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordReg = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

const verify = target => {
    clearTimeout(target.timer);

    let result = "";
    const form = target.form;
    const messageEl = form.querySelector(`[data-message="${target.name}"]`);
    const value = target.value.trim();
    const isRegister = form.id === "panel-register";

    if (!value.length) result = "必填";
    else if (isRegister){
        if (target.name === "email" && !emailReg.test(value)) result = "信箱格式不正確";
        else if (target.name === "password" && !passwordReg.test(value)) result = "至少 8 碼，需包含英文與數字";
        else if (target.name === "confirm" && value !== form.elements.password.value.trim()) result = "輸入密碼不一致";
    }

    target.setAttribute("aria-invalid", result !== "");
    messageEl.textContent = result;
    return result === "";
}

const formListener = e => {
    if (!e.target.classList.contains("js-login-input")) return;
    debounce(e.target, "timer", () => verify(e.target));

    const confirm = e.currentTarget.elements.confirm;
    if (e.target.name === "password" && confirm?.value) debounce(confirm, "timer", () => verify(confirm));
}

loginForm.addEventListener("input", formListener);
registerForm.addEventListener("input", formListener);

// remember me
const rememberKey = "rememberEmail";
const savedEmail = localStorage.getItem(rememberKey);

if (savedEmail){
    loginForm.elements.email.defaultValue = savedEmail;
    loginForm.elements.remember.defaultChecked = true;
}

const usersKey = "users";
const getUsers = () => JSON.parse(localStorage.getItem(usersKey))?? [];
const saveUsers = users => localStorage.setItem(usersKey, JSON.stringify(users));

// login
const isFormValid = (form, title) => {
    const inputs = form.querySelectorAll(".js-login-input");
    const isVerified = [...inputs].map(verify).every(Boolean);
    if (!isVerified) message.errorMessage(title, "請確認欄位資料");
    return isVerified;
}

const loginSuccess = async (title, email) => {
    localStorage.setItem(loginKey, email);
    await message.commonMessage(title);
    location.href = "./index.html";
}

const loginSubmit = async e => {
    e.preventDefault();

    if (!isFormValid(loginForm, "登入失敗")) return;

    const email = loginForm.elements.email.value.trim();
    const password = loginForm.elements.password.value.trim();
    const isUser = getUsers().some(user => user.email === email && user.password === password);
    if (!isUser){
        message.errorMessage("登入失敗", "帳號或密碼錯誤");
        return;
    }

    if (loginForm.elements.remember.checked) localStorage.setItem(rememberKey, email);
    else localStorage.removeItem(rememberKey);

    loginSuccess("登入成功", email);
}

loginForm.addEventListener("submit", loginSubmit);

// register
const registerSubmit = e => {
    e.preventDefault();

    if (!isFormValid(registerForm, "註冊失敗")) return;

    const email = registerForm.elements.email.value.trim();
    const password = registerForm.elements.password.value.trim();
    const users = getUsers();
    if (users.some(user => user.email === email)){
        message.errorMessage("註冊失敗", "此信箱已註冊");
        return;
    }

    users.push({email, password});
    saveUsers(users);
    loginSuccess("註冊成功", email);
}

registerForm.addEventListener("submit", registerSubmit);

// forget
const forget = document.querySelector(".js-forget");

const forgetListener = () => message.commonMessage("此功能尚未開放", "info");

forget.addEventListener("click", forgetListener);
