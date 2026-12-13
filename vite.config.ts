import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// 단일 HTML로 빌드: 링크 공유/오프라인/나중에 Capacitor 래핑에 모두 유리
export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
});
