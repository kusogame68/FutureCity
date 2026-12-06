import {defineConfig, type Plugin} from "vite";
import {ViteEjsPlugin} from "vite-plugin-ejs";
import {glob} from "glob";
import liveReload from "vite-plugin-live-reload";
import {fileURLToPath} from "node:url";
import path from "node:path";
import sharp from "sharp";
import {encode} from "blurhash";
import {blurhashToDataUri} from "@unpic/placeholder";

// blur.futureCity = "data:image/bmp;base64,Qk32BAAA..." (8x8 blurred BMP)
const blur: Record<string, string> = {};

await Promise.all(glob.sync("src/assets/{banner,tech,login}/*.webp")
.map(async fileName => {
    const {data, info} = await sharp(fileName).resize(32, 32, {fit: "inside"})
    .ensureAlpha()
    .raw()
    .toBuffer({resolveWithObject: true});

    blur[path.basename(fileName, ".webp")] = blurhashToDataUri(
        encode(new Uint8ClampedArray(data), info.width, info.height, 4, 4)
    );
}));

const moveOutputPlugin = (): Plugin => {
    return {
        name: "move-output",
        enforce: "post",
        apply: "build",
        generateBundle(_options, bundle): void{
            Object.keys(bundle).forEach(fileName => {
                const output = bundle[fileName];
                if (output && fileName.startsWith("pages/"))
                    output.fileName = fileName.slice("pages/".length);
            });
        },
    };
};

export default defineConfig({
    base: process.env.NODE_ENV === "production"? "/FutureCity/": "/",
    plugins: [
        liveReload(["./layout/**/*.ejs", "./pages/**/*.ejs", "./pages/**/*.html"]),
        ViteEjsPlugin({blur}),
        moveOutputPlugin()
    ],
    server: {
        open: "pages/index.html",
    },
    preview: {
        open: true,
    },
    build: {
        rolldownOptions: {
            input: Object.fromEntries(
                glob.sync("pages/**/*.html").map(
                    file => [
                        path.relative("pages", file.slice(0, file.length - path.extname(file).length)),
                        fileURLToPath(new URL(file, import.meta.url))
                    ]
                )
            ),
        },
        outDir: "dist",
    },
});
