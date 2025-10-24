import './style.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import mitt from 'mitt'

const meta = document.createElement('meta')
meta.name = 'naive-ui-style'
document.head.appendChild(meta)

const pinia = createPinia()
const app = createApp(App)
app.use(pinia)

declare global {
  interface Window {
    emitter: any;
    pluginManager: any,
  }
}

class PluginManager {
  constructor() {
  }
  async loadPlugin(pluginUrl: string, options: any) {
    const pluginModule = await import(/* @vite-ignore */pluginUrl);
    app.use(pluginModule.default, options);
    return Promise.resolve(pluginModule.default.getComponents())
  }
}


app.config.globalProperties.pluginManager = new PluginManager();
type Events = {
  changeRoute: string;
};

window.emitter = mitt<Events>();

app.mount('#app')