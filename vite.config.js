// vite.config.js

import { defineConfig} from "vite";
import {resolve} from "path"


export default defineConfig({
    build:{
        rollupOptions:{
            input:{
                main: resolve(__dirname,"index.html"),//my main entry point(home page)
                addToCart:resolve(__dirname,"./src/addToCart.html"),
                contact:resolve(__dirname,"contact.html"),
            },
        },
    },
});