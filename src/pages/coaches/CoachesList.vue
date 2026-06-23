<script>
import CoachItem from "@/components/coaches/CoachItem.vue";
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import CoachFilter from "@/components/coaches/CoachFilter.vue";
import BaseDialog from "@/components/ui/BaseDialog.vue";
import BaseSpinner from "@/components/ui/BaseSpinner.vue";

export default {
  name: "CoachesList",
  components: {BaseSpinner, BaseDialog, CoachFilter, BaseButton, BaseCard, CoachItem},

  data() {
    return {
      isLoading: false,
      error: null,
      activeFilters: {
        frontend: true,
        backend: true,
        career: true,
      }
    }
  },
  computed: {
    isLoggedIn() {
      return this.$store.getters.isAuthenticated;
    },
    isCoach() {
      return this.$store.getters["coaches/isCoach"];
    },
    filteredCoaches() {
      const coaches = this.$store.getters['coaches/coaches'];

      return coaches.filter(coach =>
          (this.activeFilters.frontend && coach.areas.includes('frontend')) ||
          (this.activeFilters.backend && coach.areas.includes('backend')) ||
          (this.activeFilters.career && coach.areas.includes('career'))
      );
    },
    hasCoaches() {
      return !this.isLoading && this.filteredCoaches.length > 0;
    }
  },
  methods: {
    filterCoaches(filters) {
      this.activeFilters = filters;
    },
    async loadCoaches(refresh = false) {
      this.error = null;
      this.isLoading = true;

      try {
        await this.$store.dispatch('coaches/loadCoaches', {
          forceRefresh: refresh,
        });
      } catch (error) {
        console.error(error);
        this.error = error.message || 'Something went wrong!';
      } finally {
        this.isLoading = false;
      }
    }
  },
  created() {
    this.loadCoaches();
  }

}
</script>

<template>
  <div>
    <Base-dialog :show="!!error" title="An error occurred!" @close="error = null">

      <p>{{ error }}</p>

    </Base-dialog>


    <section>
      <coach-filter @change-filter="filterCoaches"/>
    </section>


    <section>

      <base-card>
        <div class="controls">

          <base-button mode="outline" @click="loadCoaches(true)">
            Refresh
          </base-button>

          <base-button link to="/auth?redirect=register" v-if="!isLoggedIn">
            Login to register as a coach
          </base-button>

          <base-button
              link
              v-if="isLoggedIn && !isCoach && !isLoading "
              mode="outline"
              to="/register">
            Register as Coach
          </base-button>
        </div>


        <div v-if="isLoading">
          <base-spinner/>
        </div>

        <ul v-else-if="hasCoaches">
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
  </div>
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