import {defineConfig} from "vite";
import {ViteEjsPlugin} from "vite-plugin-ejs";
import {glob} from "glob";
import liveReload from "vite-plugin-live-reload";
import {fileURLToPath} from "node:url";
import path from "node:path";
import sharp from "sharp";
import {encode} from "blurhash";
import {blurhashToDataUri} from "@unpic/placeholder";

const blur = {};

for (const fileName of glob.sync("assets/images/{banner,tech,login}/*.webp")){
    const {data, info} = await sharp(fileName).resize(32, 32, {fit: "inside"}).ensureAlpha().raw().toBuffer({resolveWithObject: true});
    blur[path.basename(fileName, ".webp")] = blurhashToDataUri(encode(new Uint8ClampedArray(data), info.width, info.height, 4, 4));
}

const moveOutputPlugin = () => {
    return {
        name: "move-output",
        enforce: "post",
        apply: "build",
        async generateBundle(options, bundle){
            for (const fileName in bundle){
                if (fileName.startsWith("pages/")){
                    const newFileName = fileName.slice("pages/".length);
                    bundle[fileName].fileName = newFileName;
                }
            }
        }
    };
}

export default defineConfig({
    base: process.env.NODE_ENV === "production"? "/FutureCity/": "/",
    plugins: [
        liveReload(["./layout/**/*.ejs", "./pages/**/*.ejs", "./pages/**/*.html"]),
        ViteEjsPlugin({blur}),
        moveOutputPlugin()
    ],
    server: {open: "pages/index.html"},
    preview: {open: true},
    build: {
        rollupOptions: {
            input: Object.fromEntries(
                glob.sync("pages/**/*.html").map(
                    file => [
                        path.relative("pages", file.slice(0, file.length - path.extname(file).length)),
                        fileURLToPath(new URL(file, import.meta.url))
                    ]
                )
            )
        },
        outDir: "dist"
    }
});
