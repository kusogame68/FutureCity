import Swal, {
    type SweetAlertIcon,
    type SweetAlertResult,
    type SweetAlertTheme,
} from "sweetalert2";

const getTheme = (): SweetAlertTheme =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light";

const toast = true;
const position = "top-end";
const showConfirmButton = false;
const timer = 1000;
const timerProgressBar = true;
const customClass = { container: "toast-offset" };

const errorMessage = (title: string, text = ""): Promise<SweetAlertResult> =>
    Swal.fire({
        toast,
        position,
        icon: "error",
        title,
        text,
        theme: getTheme(),
        showConfirmButton,
        timer,
        timerProgressBar,
        customClass,
    });

const commonMessage = (
    title: string,
    icon: SweetAlertIcon = "success",
): Promise<SweetAlertResult> =>
    Swal.fire({
        toast,
        position,
        icon,
        title,
        theme: getTheme(),
        showConfirmButton,
        timer,
        timerProgressBar,
        customClass,
    });

export const message = { errorMessage, commonMessage };
