/// <reference types="vite/client" />

// Tell TS that '@' refers to 'src'
declare module "@/*" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
