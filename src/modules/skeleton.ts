const removeSkeleton = (item: HTMLImageElement): void => {
    item.closest(".js-skeleton")?.classList.remove("skeleton");
};

document.querySelectorAll<HTMLImageElement>(".js-skeleton img").forEach((item) => {
    if (item.complete) removeSkeleton(item);
    else {
        item.addEventListener("load", () => removeSkeleton(item));
        item.addEventListener("error", () => removeSkeleton(item));
    }
});
