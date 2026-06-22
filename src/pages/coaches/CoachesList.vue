<script>
import CoachItem from "@/components/coaches/CoachItem.vue";
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import CoachFilter from "@/components/coaches/CoachFilter.vue";

export default {
  name: "CoachesList",
  components: {CoachFilter, BaseButton, BaseCard, CoachItem},

  data() {
    return {
      activeFilters: {
        frontend: true,
        backend: true,
        career: true,
      }
    }
  },
  computed: {
    isCoach() {
      return this.$store.getters["coaches/isCoach"];
    },
    filteredCoaches() {
      const coaches = this.$store.getters['coaches/coaches'];
      return coaches.filter(coach => {
        if (this.activeFilters.frontend && coach.areas.includes('frontend')) {
          return true
        }
        if (this.activeFilters.backend && coach.areas.includes('backend')) {
          return true
        }
        if (this.activeFilters.career && coach.areas.includes('career')) {
          return true
        }
        return false
      });
    },
    hasCoaches() {
      return this.$store.getters['coaches/hasCoaches'];
    }
  },
  methods: {
    filterCoaches(filters) {
      this.activeFilters = filters;
    },
    loadCoaches() {
      this.$store.dispatch('coaches/loadCoaches');
    }
  },
  created() {
    this.loadCoaches();
  }

}
</script>

<template>
  <section>
    <coach-filter @change-filter="filterCoaches"/>
  </section>


  <section>

    <base-card>
      <div class="controls">

        <base-button mode="outline" @click="loadCoaches">
          Refresh
        </base-button>

        <base-button
            link
            v-if="!isCoach"
            mode="outline"
            to="/register">
          Register as Coach
        </base-button>
      </div>

      <ul v-if="hasCoaches">
        <coach-item
            v-for="coach in filteredCoaches"
            :key="coach.id"
            :id="coach.id"
            :rate="coach.hourlyRate"
            :areas="coach.areas"
            :last-name="coach.lastName"
            :first-name="coach.firstName"/>
      </ul>

      <h3 v-else>
        No coaches found
      </h3>
    </base-card>

  </section>
</template>

<style scoped>
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.controls {
  display: flex;
  justify-content: space-between;
}
</style>