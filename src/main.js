import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./assets/styles/style.css";

import { createApp } from "vue";
import router from "./router/index.js";
import App from "./App.vue";

createApp(App).use(router).mount("#app");
