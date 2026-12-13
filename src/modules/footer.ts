document.querySelectorAll(".js-year").forEach((item) => {
    item.textContent = `${new Date().getFullYear()}`;
});
