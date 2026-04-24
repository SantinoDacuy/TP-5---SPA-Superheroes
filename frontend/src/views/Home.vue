<template>
  <superhero-list
    title="🦸 Todos los Superhéroes"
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
