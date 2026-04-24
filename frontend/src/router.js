import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/Home.vue';
import Marvel from './views/Marvel.vue';
import DC from './views/DC.vue';
import SuperheroDetail from './views/SuperheroDetail.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
  },
  {
    path: '/marvel',
    name: 'marvel',
    component: Marvel,
  },
  {
    path: '/dc',
    name: 'dc',
    component: DC,
  },
  {
    path: '/superhero/:id',
    name: 'detail',
    component: SuperheroDetail,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
