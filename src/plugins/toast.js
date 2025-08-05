// src/plugins/toast.js
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

export default (app) => {
  app.use(Toast, {
    position: 'top-right',
    timeout: 3000,
    closeOnClick: true,
    pauseOnHover: true,
    transition: 'Vue-Toastification__fade',
    maxToasts: 5,
    newestOnTop: true,
  })
}
