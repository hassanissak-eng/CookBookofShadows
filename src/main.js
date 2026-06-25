import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// CRITICAL: Make sure this path points exactly to your tailwind file!
import './index.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')