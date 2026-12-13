import { message } from "./sweetalert.ts";
import { loginKey } from "./header.ts";

interface AuthFields extends HTMLFormControlsCollection {
    email: HTMLInputElement;
    password: HTMLInputElement;
}

interface LoginFields extends AuthFields {
    remember: HTMLInputElement;
}

interface AuthForm extends HTMLFormElement {
    readonly elements: AuthFields;
}

interface LoginForm extends HTMLFormElement {
    readonly elements: LoginFields;
}

interface User {
    email: string;
    password: string;
}

// switch tab
const tabList = document.querySelector<HTMLElement>("[role='tablist']");
const tabs = document.querySelectorAll<HTMLButtonElement>("[role='tab']");

if (!tabList) throw new Error("Can't find tab list.");

const switchTab = (tab: HTMLButtonElement): void => {
    tabs.forEach((item) => {
        const isActive = item === tab;
        const panel = document.querySelector<HTMLFormElement>(
            `#${item.getAttribute("aria-controls")}`,
        );
        if (!panel) return;

        if (!isActive) panel.reset();
        panel.querySelectorAll("p").forEach((p) => {
            p.textContent = "";
        });

        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", String(isActive));
        panel.classList.toggle("d-none", !isActive);
    });
};

const tabListListener = (e: MouseEvent): void => {
    if (!(e.target instanceof Element)) return;
    const tab = e.target.closest<HTMLButtonElement>("[role='tab']");
    if (!tab) return;
    switchTab(tab);
};

tabList.addEventListener("click", tabListListener);

// debounce
const timers = new WeakMap<HTMLInputElement, ReturnType<typeof setTimeout>>();

const debounce = (target: HTMLInputElement, callback: () => void, delay = 300): void => {
    clearTimeout(timers.get(target));
    timers.set(target, setTimeout(callback, delay));
};

// verify
const loginForm = document.querySelector<LoginForm>("#panel-login");
const registerForm = document.querySelector<AuthForm>("#panel-register");
const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordReg = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

if (!loginForm || !registerForm) throw new Error("Can't find login or register form.");

const verify = (target: HTMLInputElement): boolean => {
    clearTimeout(timers.get(target));

    let result = "";
    const form = target.form as AuthForm;
    const messageEl = form.querySelector<HTMLElement>(`[data-message="${target.name}"]`);
    const value = target.value.trim();
    const isRegister = form.id === "panel-register";

    if (!value.length) result = "必填";
    else if (isRegister) {
        if (target.name === "email" && !emailReg.test(value)) result = "信箱格式不正確";
        else if (target.name === "password" && !passwordReg.test(value))
            result = "至少 8 碼，需包含英文與數字";
        else if (target.name === "confirm" && value !== form.elements.password.value.trim())
            result = "輸入密碼不一致";
    }

    target.setAttribute("aria-invalid", String(result !== ""));
    if (messageEl) messageEl.textContent = result;
    return result === "";
};

const formListener = (e: Event): void => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement) || !target.classList.contains("js-login-input"))
        return;
    debounce(target, () => verify(target));

    const confirm = (e.currentTarget as AuthForm).elements.namedItem("confirm");
    if (target.name === "password" && confirm instanceof HTMLInputElement && confirm.value)
        debounce(confirm, () => verify(confirm));
};

loginForm.addEventListener("input", formListener);
registerForm.addEventListener("input", formListener);

// remember me
const rememberKey = "rememberEmail";
const savedEmail = localStorage.getItem(rememberKey);

if (savedEmail) {
    loginForm.elements.email.defaultValue = savedEmail;
    loginForm.elements.remember.defaultChecked = true;
}

const usersKey = "users";
const getUsers = (): User[] => JSON.parse(localStorage.getItem(usersKey) ?? "[]") as User[];
const saveUsers = (users: User[]): void => localStorage.setItem(usersKey, JSON.stringify(users));

// login
const isFormValid = (form: AuthForm, title: string): boolean => {
    const inputs = form.querySelectorAll<HTMLInputElement>(".js-login-input");
    const isVerified = [...inputs].map(verify).every(Boolean);
    if (!isVerified) void message.errorMessage(title, "請確認欄位資料");
    return isVerified;
};

const loginSuccess = async (title: string, email: string): Promise<void> => {
    localStorage.setItem(loginKey, email);
    await message.commonMessage(title);
    location.href = "./index.html";
};

const loginSubmit = (e: SubmitEvent): void => {
    e.preventDefault();

    if (!isFormValid(loginForm, "登入失敗")) return;

    const email = loginForm.elements.email.value.trim();
    const password = loginForm.elements.password.value.trim();
    const isUser = getUsers().some((user) => user.email === email && user.password === password);
    if (!isUser) {
        void message.errorMessage("登入失敗", "帳號或密碼錯誤");
        return;
    }

    if (loginForm.elements.remember.checked) localStorage.setItem(rememberKey, email);
    else localStorage.removeItem(rememberKey);

    void loginSuccess("登入成功", email);
};

loginForm.addEventListener("submit", loginSubmit);

// register
const registerSubmit = (e: SubmitEvent): void => {
    e.preventDefault();

    if (!isFormValid(registerForm, "註冊失敗")) return;

    const email = registerForm.elements.email.value.trim();
    const password = registerForm.elements.password.value.trim();
    const users = getUsers();
    if (users.some((user) => user.email === email)) {
        void message.errorMessage("註冊失敗", "此信箱已註冊");
        return;
    }

    users.push({ email, password });
    saveUsers(users);
    void loginSuccess("註冊成功", email);
};

registerForm.addEventListener("submit", registerSubmit);

// forget
const forget = document.querySelector<HTMLButtonElement>(".js-forget");

if (!forget) throw new Error("Can't find forget button.");

const forgetListener = (): void => {
    void message.commonMessage("此功能尚未開放", "info");
};

forget.addEventListener("click", forgetListener);
