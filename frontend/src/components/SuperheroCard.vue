<template>
  <div class="superhero-card">
    <div class="card-image">
      <img :src="superhero.imagenes[0]" :alt="superhero.nombre" />
      <div class="card-house-badge" :class="superhero.casa.toLowerCase()">
        {{ superhero.casa }}
      </div>
    </div>
    <div class="card-content">
      <h3 class="card-title">{{ superhero.nombre }}</h3>
      <p class="card-real-name" v-if="superhero.nombreReal">
        {{ superhero.nombreReal }}
      </p>
      <p class="card-bio">{{ truncateBio(superhero.biografia) }}</p>
      <div class="card-footer">
        <span class="card-year">{{ superhero.anioAparicion }}</span>
        <button class="card-button" @click="viewDetails">Ver detalle</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    superhero: {
      type: Object,
      required: true,
    },
  },
  methods: {
    truncateBio(bio) {
      const maxLength = 100;
      return bio.length > maxLength ? bio.substring(0, maxLength) + '...' : bio;
    },
    viewDetails() {
      this.$router.push({
        name: 'detail',
        params: { id: this.superhero._id },
      });
    },
  },
};
</script>

<style scoped>
.superhero-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.superhero-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

.card-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #f0f0f0;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-house-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
  color: white;
  text-transform: uppercase;
}

.card-house-badge.marvel {
  background: #e81b23;
}

.card-house-badge.dc {
  background: #0052cc;
}

.card-content {
  padding: 16px;
}

.card-title {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: bold;
  color: #1a1a1a;
}

.card-real-name {
  margin: 0 0 8px 0;
  font-size: 12px;
  color: #666;
  font-style: italic;
}

.card-bio {
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #555;
  line-height: 1.4;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-year {
  font-size: 12px;
  color: #999;
  font-weight: 500;
}

.card-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: opacity 0.2s;
  font-weight: 600;
}

.card-button:hover {
  opacity: 0.9;
}

.card-button:active {
  transform: scale(0.98);
}
</style>
