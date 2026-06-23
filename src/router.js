import {createRouter, createWebHistory} from 'vue-router';
import coachesList from "@/pages/coaches/CoachesList.vue";
import coachesDetails from "@/pages/coaches/CoachesDetails.vue";
import contactCoach from "@/pages/requests/ContactCoach.vue";
import CoachesRegistration from "@/pages/coaches/CoachesRegistration.vue";
import requestReceived from "@/pages/requests/RequestReceived.vue";
import NotFound from "@/pages/NotFound.vue";
import UserAuth from "@/pages/auth/UserAuth.vue";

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
    },
    {
      path: '/requests',
      component: requestReceived,
    },
    {
      path: '/auth',
      component: UserAuth
    }
    ,
    {
      path: '/:notFound(.*)*',
      component: NotFound,
    },
  ],
});

export default router;