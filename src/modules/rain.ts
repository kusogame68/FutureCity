import RainyDay from "./vendor/rainyday.min.js";

const image = document.querySelector<HTMLImageElement>(".js-rain");

if (!image) throw new Error("Can't find rain image.");

let rainEffect: RainyDay | undefined;
let lastWidth = 0;
let lastHeight = 0;
let resizeTimer: ReturnType<typeof setTimeout> | undefined;

const initRainEffect = (): void => {
    if (image.clientWidth === lastWidth && image.clientHeight === lastHeight) return;
    lastWidth = image.clientWidth;
    lastHeight = image.clientHeight;

    if (rainEffect) {
        rainEffect.animateDrops = (): void => {};
        (rainEffect.canvas as HTMLCanvasElement).remove();
    }

    rainEffect = new RainyDay({
        image,
        parentElement: image.parentElement,
        gravityAngle: Math.PI / 3,
        fps: 30,
    });

    rainEffect.rain(
        [
            [10, 8, 0.05, 1],
            [7, 7, 0.2, 1],
            [2, 1, 0.5, 1],
        ],
        20,
    );
};

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("load", initRainEffect);
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(initRainEffect, 300);
    });
}
