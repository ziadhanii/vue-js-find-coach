<script>
import CoachForm from "@/components/coaches/CoachForm.vue";
import BaseCard from "@/components/ui/BaseCard.vue";

export default {
  name: "CoachesList",
  components: {BaseCard, CoachForm},
  methods: {
    saveData(data) {
      this.$store.dispatch('coaches/registerCoach', data);
      this.$router.push('/coaches');
    }
  }
}
</script>

<template>
  <section>
    <base-card>
      <h2>Register as a Coach now !</h2>
      <CoachForm @save-data="saveData"/>
    </base-card>
  </section>
</template>

<style scoped>

</style>