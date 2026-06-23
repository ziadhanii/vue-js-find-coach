const BASE_URL =
  'https://vue-js-find-coach-default-rtdb.europe-west1.firebasedatabase.app';

export default {
  async contactCoach(context, payload) {
    const requestData = {
      userEmail: payload.email,
      message: payload.message,
    };

    try {
      const response = await fetch(
        `${BASE_URL}/requests/${payload.coachId}.json`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestData),
        }
      );

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(
          responseData?.message || 'Failed to send request.'
        );
      }

      context.commit('addRequest', {
        ...requestData,
        id: responseData.name,
        coachId: payload.coachId,
      });
    } catch (error) {
      throw new Error(error.message || 'Something went wrong.');
    }
  },
  async fetchRequests(context) {
    const coachId = context.rootGetters.userId;

    const token = context.rootGetters.token;


    const response = await fetch(`${BASE_URL}/requests/${coachId}.json?auth=` + token);

    const responseData = await response.json();
    if (!response.ok) {
      throw new Error(responseData?.message || 'Failed to fetch request.');
    }
    const requests = Object.entries(responseData || {}).map(
      ([id, request]) => ({
        id,
        coachId,
        userEmail: request.userEmail,
        message: request.message,
      })
    );

    context.commit('setRequests', requests);

  }
};