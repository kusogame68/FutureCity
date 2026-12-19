import { defineConfig, type Plugin } from "vite";
import { ViteEjsPlugin } from "vite-plugin-ejs";
import { glob } from "glob";
import liveReload from "vite-plugin-live-reload";
import { fileURLToPath, URL } from "node:url";
import path from "node:path";
import sharp from "sharp";
import { encode } from "blurhash";
import { blurhashToDataUri } from "@unpic/placeholder";

// blur.futureCity = "data:image/bmp;base64,Qk32BAAA..."
// blurhashToDataUri outputs an 8x8 BMP by default; encode() here samples 4x4 blurhash components.
const blur: Record<string, string> = {};

await Promise.all(
    glob.sync("src/assets/{banner,tech,login}/*.webp").map(async (fileName) => {
        const name = path.basename(fileName, ".webp");

        try {
            const { data, info } = await sharp(fileName)
                .resize(32, 32, { fit: "inside" })
                .ensureAlpha()
                .raw()
                .toBuffer({ resolveWithObject: true });

            blur[name] = blurhashToDataUri(
                encode(new Uint8ClampedArray(data), info.width, info.height, 4, 4),
            );
        } catch (err) {
            console.warn(`[blur] Failed to generate placeholder for ${fileName}:`, err);
            blur[name] = "";
        }
    }),
);

const moveOutputPlugin = (): Plugin => {
    return {
        name: "move-output",
        enforce: "post",
        apply: "build",
        generateBundle(_options, bundle): void {
            Object.values(bundle).forEach((output) => {
                if (output.fileName.startsWith("pages/"))
                    output.fileName = output.fileName.slice("pages/".length);
            });
        },
    };
};

export default defineConfig(({ mode }) => ({
    base: mode === "production" ? "/FutureCity/" : "/",
    plugins: [liveReload(["./layout/**/*.ejs"]), ViteEjsPlugin({ blur }), moveOutputPlugin()],
    server: {
        open: "pages/index.html",
    },
    preview: {
        open: true,
    },
    build: {
        rolldownOptions: {
            input: Object.fromEntries(
                glob
                    .sync("pages/**/*.html")
                    .map((file) => [
                        path.relative(
                            "pages",
                            file.slice(0, file.length - path.extname(file).length),
                        ),
                        fileURLToPath(new URL(file, import.meta.url)),
                    ]),
            ),
        },
        outDir: "dist",
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
}));
