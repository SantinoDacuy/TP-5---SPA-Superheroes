<template>
  <superhero-list
    title="🔵 Superhéroes de DC"
    filter-casa="dc"
    @show-toast="$emit('show-toast', $event)"
  />
</template>

<script>
import SuperheroList from '../components/SuperheroList.vue';

export default {
  components: {
    SuperheroList,
  },
};
</script>
