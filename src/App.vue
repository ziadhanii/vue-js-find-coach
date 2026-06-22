<script>
import Nav from "@/components/layout/Nav.vue";

export default {
  name: "App",
  components: {
    Nav,
  }
}
</script>


<template>
  <Nav/>
  <router-view/>
</template>


<style>
@import url("https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap");

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-family: "Roboto", sans-serif;
}
</style>