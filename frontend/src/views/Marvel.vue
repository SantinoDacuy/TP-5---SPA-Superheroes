<template>
  <superhero-list
    title="🔴 Superhéroes de Marvel"
    filter-casa="marvel"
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
