import mutations from './mutations';
import getters from './getters';
import actions from './actions';

export default {
  namespaced: true,
  state() {
    return {
      lastFetch: null,
      coaches: [
        {
          id: 'c1',
          firstName: 'Ziad',
          lastName: 'Hany',
          areas: ['frontend', 'backend', 'career'],
          description:
            "I'm Ziad and I've worked as a freelance web developer for years. Let me help you become a developer as well!",
          hourlyRate: 30
        },
        {
          id: 'c2',
          firstName: 'Nour',
          lastName: 'Mohammed',
          areas: ['backend', 'career'],
          description:
            'I am Nour and as a senior developer in a big tech company, I can help you get your first job or progress in your current role.',
          hourlyRate: 30
        }
      ]
    }
  },
  mutations: mutations,
  getters: getters,
  actions: actions
}