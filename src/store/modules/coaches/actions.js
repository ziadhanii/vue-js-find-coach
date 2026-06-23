const BASE_URL =
  'https://vue-js-find-coach-default-rtdb.europe-west1.firebasedatabase.app';

export default {
  async registerCoach(context, data) {
    const userId = context.rootGetters.userId;

    const coachData = {
      firstName: data.first,
      lastName: data.last,
      areas: data.areas,
      description: data.desc,
      hourlyRate: data.rate,
    };

    try {
      const token = context.rootGetters.token;

      const response = await fetch(
        `${BASE_URL}/coaches/${userId}.json?auth=` + token,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(coachData),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to register coach.');
      }

      context.commit('registerCoach', {
        ...coachData,
        id: userId,
      });
    } catch (error) {
      throw new Error(error.message || 'Something went wrong.');
    }
  },

  async loadCoaches(context, payload) {
    try {

      if (!payload.forceRefresh && !context.getters.shouldUpdate) {
        return;
      }

      const response = await fetch(
        `${BASE_URL}/coaches.json`
      );

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(
          responseData?.message || 'Failed to fetch coaches.'
        );
      }

      const coaches = Object.entries(responseData || {}).map(
        ([id, coach]) => ({
          id,
          firstName: coach.firstName,
          lastName: coach.lastName,
          description: coach.description,
          hourlyRate: coach.hourlyRate,
          areas: coach.areas,
        })
      );

      context.commit('setCoaches', coaches);
      context.commit('setFetchTimeStamp');
    } catch (error) {
      throw new Error(error.message || 'Failed to load coaches.');
    }
  },
};