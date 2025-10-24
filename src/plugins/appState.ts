// plugins/appState.ts
import { App, reactive } from "vue";

export default {
  install(app: App) {
    const state = reactive({ user: null, theme: "light" });
    app.provide("appState", state);
  }
};
