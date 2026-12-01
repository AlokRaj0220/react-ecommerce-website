// vite.config.js

import { defineConfig} from "vite";
import {resolve} from "path"


export default defineConfig({
    build:{
        rollupOptions:{
            input:{
                main: resolve(__dirname,"index.html"),//my main entry point(home page)
                products: resolve(__dirname,"products.html"),
                contact:resolve(__dirname,"contact.html"),
                login: resolve(__dirname,"login.html"),
                shoppingPlanner: resolve(__dirname,"shoppingPlanner.html"),
                wishlist: resolve(__dirname,"wishlist.html"),
                addToCart:resolve(__dirname,"./src/addToCart.html"),
            },
        },
    },
});