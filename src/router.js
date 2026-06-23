import {createRouter, createWebHistory} from 'vue-router';
import coachesList from "@/pages/coaches/CoachesList.vue";
import coachesDetails from "@/pages/coaches/CoachesDetails.vue";
import contactCoach from "@/pages/requests/ContactCoach.vue";
import CoachesRegistration from "@/pages/coaches/CoachesRegistration.vue";
import requestReceived from "@/pages/requests/RequestReceived.vue";
import NotFound from "@/pages/NotFound.vue";
import UserAuth from "@/pages/auth/UserAuth.vue";
import store from "@/store/index.js";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/coaches',
    },
    {
      path: '/coaches',
      component: coachesList,
    },
    {
      path: '/coaches/:id',
      component: coachesDetails,
      props: true,
      children: [
        {
          path: 'contact',
          component: contactCoach,
        },
      ],
    },
    {
      path: '/register',
      component: CoachesRegistration,
      meta: {
        requiresAuth: true,
      }
    },
    {
      path: '/requests',
      component: requestReceived,
      meta: {
        requiresAuth: true,
      }
    },
    {
      path: '/auth',
      component: UserAuth,
      meta: {
        requiresUnAuth: true,
      }
    }
    ,
    {
      path: '/:notFound(.*)*',
      component: NotFound,
    },
  ],
});

router.beforeEach((to, _, next) => {
  if (to.meta.requiresAuth && !store.getters.isAuthenticated) {
    next('/auth');
  } else if (
    to.meta.requiresUnAuth &&
    store.getters.isAuthenticated
  ) {
    next('/coaches');
  } else {
    next();
  }
});

export default router;