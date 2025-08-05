
import { createApp } from 'vue';
import TaskList from './presentation/views/TaskList.vue';
import './style.css';
import installToast from './plugins/toast'


const app = createApp(TaskList);
installToast(app)
app.mount('#app');
