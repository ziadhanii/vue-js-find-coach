import {createStore} from 'vuex';

import coachModule from './modules/coaches';

export default createStore({
  modules: {
    coaches: coachModule,
  },
  state() {
    return {
      userId: 'u1'
    }
  },
  getters: {
    userId(state) {
      return state.userId
    }
  }
});