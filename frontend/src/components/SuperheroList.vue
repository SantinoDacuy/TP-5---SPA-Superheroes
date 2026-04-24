<template>
  <div class="list-container">
    <div class="list-header">
      <h2>{{ title }}</h2>
      <button class="btn-create" @click="openCreateForm">+ Nuevo Superhéroe</button>
    </div>

    <div class="search-box">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="🔍 Buscar por nombre..."
        class="search-input"
      />
    </div>

    <div class="superheroes-grid">
      <superhero-card
        v-for="hero in filteredSuperheroes"
        :key="hero._id"
        :superhero="hero"
        @click="selectHero(hero)"
      />
    </div>

    <div v-if="filteredSuperheroes.length === 0" class="empty-state">
      <p>{{ searchQuery ? 'No se encontraron superhéroes' : 'Cargando...' }}</p>
    </div>

    <superhero-form
      v-if="showForm"
      :is-editing="isEditing"
      :initial-data="selectedHero"
      @submit="handleFormSubmit"
      @close="closeForm"
    />
  </div>
</template>

<script>
import SuperheroCard from '../components/SuperheroCard.vue';
import SuperheroForm from '../components/SuperheroForm.vue';
import api from '../services/api';

export default {
  components: {
    SuperheroCard,
    SuperheroForm,
  },
  props: {
    title: {
      type: String,
      required: true,
    },
    filterCasa: {
      type: String,
      default: null,
    },
  },
  data() {
    return {
      superheroes: [],
      searchQuery: '',
      showForm: false,
      isEditing: false,
      selectedHero: {},
      loading: true,
    };
  },
  computed: {
    filteredSuperheroes() {
      return this.superheroes.filter((hero) =>
        hero.nombre.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    },
  },
  methods: {
    async loadSuperheroes() {
      try {
        this.loading = true;
        let response;

        if (this.filterCasa === 'marvel') {
          response = await api.getMarvelSuperheroes();
        } else if (this.filterCasa === 'dc') {
          response = await api.getDCSuperheroes();
        } else {
          response = await api.getAllSuperheroes();
        }

        this.superheroes = response.data.data || [];
      } catch (error) {
        this.$emit('show-toast', {
          message: 'Error al cargar los superhéroes',
          type: 'error',
        });
      } finally {
        this.loading = false;
      }
    },
    openCreateForm() {
      this.isEditing = false;
      this.selectedHero = {};
      this.showForm = true;
    },
    selectHero(hero) {
      this.isEditing = true;
      this.selectedHero = hero;
      this.showForm = true;
    },
    closeForm() {
      this.showForm = false;
      this.selectedHero = {};
    },
    async handleFormSubmit(formData) {
      try {
        if (this.isEditing) {
          await api.updateSuperhero(this.selectedHero._id, formData);
          this.$emit('show-toast', {
            message: `${formData.nombre} actualizado exitosamente`,
            type: 'success',
          });
        } else {
          await api.createSuperhero(formData);
          this.$emit('show-toast', {
            message: `${formData.nombre} creado exitosamente`,
            type: 'success',
          });
        }
        this.closeForm();
        await this.loadSuperheroes();
      } catch (error) {
        this.$emit('show-toast', {
          message: 'Error al guardar el superhéroe',
          type: 'error',
        });
      }
    },
  },
  mounted() {
    this.loadSuperheroes();
  },
};
</script>

<style scoped>
.list-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.list-header h2 {
  margin: 0;
  font-size: 28px;
  color: #1a1a1a;
}

.btn-create {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-create:hover {
  opacity: 0.9;
}

.search-box {
  margin-bottom: 24px;
}

.search-input {
  width: 100%;
  max-width: 400px;
  padding: 12px 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
}

.superheroes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 18px;
}

@media (max-width: 768px) {
  .list-header {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }

  .superheroes-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}

@media (max-width: 480px) {
  .superheroes-grid {
    grid-template-columns: 1fr;
  }
}
</style>
