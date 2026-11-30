import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server :{
    proxy:{
      '/events':{
        target : 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})
//events로 시작하는 요청을전달(전달할 요청경로)
//target: 요청을 처리할 express 서버주소
//changeOrigin: ture -> 프록시가
