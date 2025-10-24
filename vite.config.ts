import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import path from 'path'
//import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    define: {
      'process.env.NODE_ENV': `'${process.env.NODE_ENV}'`,
      'process.env.TUSIMPLE': !!process.env.TUSIMPLE,
      __DEV__: process.env.NODE_ENV !== 'production',
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },

    server: {
      host: '0.0.0.0',
      proxy: {
      },
      watch: {
        usePolling: true
      },
    },
    base: env.VITE_APP_BASE_URL,
    plugins: [
      vue(),
      basicSsl(),
      // VueI18nPlugin({
      //   /* options */
      //   // locale messages resource pre-compile option
      //   include: resolve(dirname(fileURLToPath(import.meta.url)), './src/locales/'),
      // }),
      viteStaticCopy({
        targets: [
          {
            src: env.VITE_IMAGE_SRC + '*',
            dest: 'assets/images/'
          },
          // {
          //   src: 'libs/fonts/yekanX/*',
          //   dest: 'assets/font/'
          // }
        ]
      })
    ],
    esbuild: {
      jsx: 'transform',
      jsxFactory: 'h',
      jsxFragment: 'Fragment'
    },
    build: {
      // minify: 'esbuild',
      //  minify: 'terser',
      //  cssCodeSplit: false,
      jsCodeSplit: false,
      minify: true,
      cssMinify: true,
      rollupOptions: {
        output: {
          assetFileNames: assetInfo => {
            const ext = assetInfo.name?.split('.').pop();
            if (ext === 'woff' || ext === 'woff2') {
              return `assets/font/[name][extname]`;
            } else if (ext === 'css') {
              return `assets/css/[name]_[hash][extname]`;
            }
            return `assets/[name]_[hash][extname]`;
          },
          chunkFileNames: () => {
            return `assets/js/[name]_[hash].js`;
          },
          entryFileNames: () => {
            return `assets/js/[name]_[hash].js`;
          },

        },
      }
    },
    resolve: {
      alias: [
        { find: '@', replacement: path.resolve(__dirname, 'src') },
        { find: 'uikit', replacement: path.resolve(__dirname, 'uikit') },
        { find: 'components', replacement: path.resolve(__dirname, 'src/components') },
        { find: 'types', replacement: path.resolve(__dirname, 'src/types') },
        { find: 'interfaces', replacement: path.resolve(__dirname, 'src/interfaces') },
        { find: 'stores', replacement: path.resolve(__dirname, 'src/stores') },
        { find: 'utils', replacement: path.resolve(__dirname, 'src/utils') },
      ],
    },
    css: {
      preprocessorOptions: {
        scss: {

        },
      },
    },
  };
});
