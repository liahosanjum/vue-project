import { createApp } from 'vue';
import App from "./App.vue";
import ContactUs from "./components/ContactUs.vue";


const app = createApp(App);
// naming convention for adding a component should be kebab-case or pascal case
// Global components
app.component("ContactUs", ContactUs)
 

 

app.mount('#app')
