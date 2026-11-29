import Swal from "sweetalert2";

const getTheme = () => document.documentElement.dataset.theme;

const toast = true;
const position = "top-end";
const showConfirmButton = false;
const timer = 1000;
const timerProgressBar = true;
const customClass = {container: "toast-offset"};

const errorMessage = (title, text = "") => Swal.fire({
    toast,
    position,
    icon: "error",
    title,
    text,
    theme: getTheme(),
    showConfirmButton,
    timer,
    timerProgressBar,
    customClass
});

const commonMessage = (title, icon = "success") => Swal.fire({
    toast,
    position,
    icon,
    title,
    theme: getTheme(),
    showConfirmButton,
    timer,
    timerProgressBar,
    customClass
});

export const message = {errorMessage, commonMessage};
