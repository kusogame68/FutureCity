const removeSkeleton = item => item.closest(".js-skeleton").classList.remove("skeleton");

document.querySelectorAll(".js-skeleton img").forEach(item => {
    if (item.complete) removeSkeleton(item);
    else{
        item.addEventListener("load", () => removeSkeleton(item));
        item.addEventListener("error", () => removeSkeleton(item));
    }
});
