<template>
  <div class="detail-container">
    <div class="detail-header">
      <router-link to="/" class="btn-back">← Volver</router-link>
    </div>

    <div v-if="loading" class="loading">Cargando...</div>

    <div v-if="!loading && superhero" class="detail-content">
      <div class="detail-main">
        <image-carousel :images="superhero.imagenes" />

        <div class="detail-info">
          <div class="header-row">
            <div>
              <h1>{{ superhero.nombre }}</h1>
              <p v-if="superhero.nombreReal" class="real-name">
                {{ superhero.nombreReal }}
              </p>
            </div>
            <div class="house-logo-container">
              <div v-if="superhero.casa === 'Marvel'" class="logo-marvel">
                MARVEL
              </div>
              <div v-else class="logo-dc">
                <svg viewBox="0 0 100 100" class="dc-svg">
                  <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="4"/>
                  <text x="50" y="65" text-anchor="middle" font-family="Arial Black" font-size="40" fill="currentColor">DC</text>
                </svg>
              </div>
            </div>
          </div>

          <div class="info-grid">
            <div class="info-item">
              <label>Año de Aparición</label>
              <p>{{ superhero.anioAparicion }}</p>
            </div>
            <div class="info-item">
              <label>Casa</label>
              <p>{{ superhero.casa }}</p>
            </div>
          </div>

          <div class="section">
            <h3>Biografía</h3>
            <p>{{ superhero.biografia }}</p>
          </div>

          <div v-if="superhero.equipamiento.length > 0" class="section">
            <h3>Equipamiento</h3>
            <ul class="equipment-list">
              <li v-for="(item, idx) in superhero.equipamiento" :key="idx">
                {{ item }}
              </li>
            </ul>
          </div>

          <div class="action-buttons">
            <button class="btn btn-edit" @click="editSuperhero">✏️ Editar</button>
            <button class="btn btn-delete" @click="deleteSuperhero">🗑️ Eliminar</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!loading && !superhero" class="not-found">
      <p>Superhéroe no encontrado</p>
      <router-link to="/">Volver al inicio</router-link>
    </div>

    <superhero-form
      v-if="showForm"
      :is-editing="true"
      :initial-data="superhero"
      @submit="handleFormSubmit"
      @close="closeForm"
    />
  </div>
</template>

<script>
import ImageCarousel from '../components/ImageCarousel.vue';
import SuperheroForm from '../components/SuperheroForm.vue';
import api from '../services/api';

export default {
  components: {
    ImageCarousel,
    SuperheroForm,
  },
  data() {
    return {
      superhero: null,
      loading: true,
      showForm: false,
    };
  },
  methods: {
    async loadSuperhero() {
      try {
        this.loading = true;
        const id = this.$route.params.id;
        const response = await api.getSuperheroById(id);
        this.superhero = response.data.data;
      } catch (error) {
        this.$emit('show-toast', {
          message: 'Error al cargar el superhéroe',
          type: 'error',
        });
      } finally {
        this.loading = false;
      }
    },
    editSuperhero() {
      this.showForm = true;
    },
    closeForm() {
      this.showForm = false;
    },
    async handleFormSubmit(formData) {
      try {
        await api.updateSuperhero(this.superhero._id, formData);
        this.$emit('show-toast', {
          message: `${formData.nombre} actualizado exitosamente`,
          type: 'success',
        });
        await this.loadSuperhero();
        this.closeForm();
      } catch (error) {
        this.$emit('show-toast', {
          message: 'Error al actualizar el superhéroe',
          type: 'error',
        });
      }
    },
    async deleteSuperhero() {
      if (confirm('¿Estás seguro de que deseas eliminar este superhéroe?')) {
        try {
          await api.deleteSuperhero(this.superhero._id);
          this.$emit('show-toast', {
            message: `${this.superhero.nombre} eliminado exitosamente`,
            type: 'success',
          });
          setTimeout(() => {
            this.$router.push('/');
          }, 1000);
        } catch (error) {
          this.$emit('show-toast', {
            message: 'Error al eliminar el superhéroe',
            type: 'error',
          });
        }
      }
    },
  },
  mounted() {
    this.loadSuperhero();
  },
  watch: {
    '$route.params.id'() {
      this.loadSuperhero();
    },
  },
};
</script>

<style scoped>
.detail-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.detail-header {
  margin-bottom: 20px;
}

.btn-back {
  display: inline-block;
  padding: 10px 20px;
  background: #eee;
  color: #333;
  text-decoration: none;
  border-radius: 6px;
  transition: background 0.2s;
}

.btn-back:hover {
  background: #ddd;
}

.loading,
.not-found {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 18px;
}

.not-found a {
  display: inline-block;
  margin-top: 20px;
  color: #667eea;
  text-decoration: none;
}

.detail-content {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.detail-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  padding: 24px;
}

.detail-info {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.header-row h1 {
  margin: 0;
  font-size: 32px;
  color: #1a1a1a;
}

.real-name {
  margin: 4px 0 0 0;
  color: #666;
  font-style: italic;
}

.logo-marvel {
  background: #e81b23;
  color: white;
  padding: 8px 12px;
  font-family: 'Arial Black', sans-serif;
  font-weight: bold;
  font-size: 24px;
  letter-spacing: -1px;
  transform: scaleY(1.2);
  display: inline-block;
  border: 1px solid white;
}

.logo-dc {
  color: #0052cc;
  width: 60px;
  height: 60px;
}

.dc-svg {
  width: 100%;
  height: 100%;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-item label {
  font-size: 12px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
}

.info-item p {
  margin: 0;
  font-size: 16px;
  color: #333;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section h3 {
  margin: 0;
  font-size: 18px;
  color: #1a1a1a;
}

.section p {
  margin: 0;
  color: #555;
  line-height: 1.6;
}

.equipment-list {
  margin: 0;
  padding-left: 20px;
  color: #555;
}

.equipment-list li {
  margin: 6px 0;
}

.action-buttons {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.btn {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-edit {
  background: #667eea;
  color: white;
}

.btn-edit:hover {
  opacity: 0.9;
}

.btn-delete {
  background: #ef4444;
  color: white;
}

.btn-delete:hover {
  opacity: 0.9;
}

@media (max-width: 768px) {
  .detail-main {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .header-row {
    flex-direction: column;
  }
}
</style>
