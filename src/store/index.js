import {createStore} from 'vuex';

import coachModule from './modules/coaches';

export default createStore({
  modules: {
    coaches: coachModule,
  },
});