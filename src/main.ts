import "@fontsource/noto-sans-tc/400.css";
import "@fontsource/noto-sans-tc/500.css";
import "@fontsource/noto-sans-tc/700.css";

import "./styles/all.scss";

import "./modules/header.ts";
import "./modules/footer.ts";
import "./modules/consent.ts";

declare global {
    interface Window {
        dataLayer: IArguments[];
    }

    interface ViteTypeOptions {
        strictImportMetaEnv: unknown;
    }

    interface ImportMetaEnv {
        readonly VITE_GA_ID?: string;
    }
}
