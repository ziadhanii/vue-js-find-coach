export default {
  async registerCoach(context, data) {
    const userId = context.rootGetters.userId;

    const coachData = {
      firstName: data.first,
      lastName: data.last,
      areas: data.areas,
      description: data.desc,
      hourlyRate: data.rate
    }

    const response = await fetch(`https://vue-js-find-coach-default-rtdb.europe-west1.firebasedatabase.app/coaches/${userId}.json`, {
      method: 'PUT',
      body: JSON.stringify(coachData),
    });

    // const responseData = await response.json();

    if (!response.ok) {
      // error
    }


    context.commit('registerCoach', {
      ...coachData,
      id: userId,
    });
  },
  async loadCoaches(context) {
    const response = await fetch(`https://vue-js-find-coach-default-rtdb.europe-west1.firebasedatabase.app/coaches.json`);

    const responseDate = await response.json();

    if (!response.ok) {
      throw new Error(responseDate.message || 'Failed to fetch!');
    }

    const coaches = [];


    for (const key in responseDate) {
      const coach = {
        firstName: responseDate[key].firstName,
        lastName: responseDate[key].lastName,
        description: responseDate[key].description,
        hourlyRate: responseDate[key].hourlyRate,
        areas: responseDate[key].areas,
        id: key,
      };
      coaches.push(coach);
    }

    context.commit('setCoaches', coaches);

  }
};