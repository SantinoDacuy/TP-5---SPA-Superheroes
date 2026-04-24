<template>
  <div class="superhero-form-modal">
    <div class="modal-overlay" @click="close"></div>
    <div class="modal-content">
      <div class="modal-header">
        <h2>{{ isEditing ? 'Editar' : 'Crear' }} Superhéroe</h2>
        <button class="modal-close" @click="close">✕</button>
      </div>

      <form @submit.prevent="submitForm" class="form">
        <div class="form-group">
          <label>Nombre *</label>
          <input
            v-model="form.nombre"
            type="text"
            placeholder="Nombre del superhéroe"
            required
          />
        </div>

        <div class="form-group">
          <label>Nombre Real</label>
          <input
            v-model="form.nombreReal"
            type="text"
            placeholder="Nombre real del personaje"
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Año de Aparición *</label>
            <input
              v-model.number="form.anioAparicion"
              type="number"
              min="1938"
              required
            />
          </div>
          <div class="form-group">
            <label>Casa *</label>
            <select v-model="form.casa" required>
              <option value="">Seleccionar</option>
              <option value="Marvel">Marvel</option>
              <option value="DC">DC</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Biografía *</label>
          <textarea
            v-model="form.biografia"
            placeholder="Breve biografía del superhéroe"
            rows="4"
            required
          ></textarea>
        </div>

        <div class="form-group">
          <label>Equipamiento (separado por comas)</label>
          <input
            v-model="equipamientoInput"
            type="text"
            placeholder="Arma 1, Arma 2, Arma 3"
          />
        </div>

        <div class="form-group">
          <label>URLs de Imágenes (una por línea) *</label>
          <textarea
            v-model="imagenesInput"
            placeholder="https://yoolk.ninja/iconset/charavatar/1.svg"
            rows="3"
            required
          ></textarea>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="close">Cancelar</button>
          <button type="submit" class="btn-submit" :disabled="loading">
            {{ loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    isEditing: {
      type: Boolean,
      default: false,
    },
    initialData: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      loading: false,
      form: {
        nombre: '',
        nombreReal: '',
        anioAparicion: new Date().getFullYear(),
        casa: '',
        biografia: '',
        equipamiento: [],
        imagenes: [],
      },
      equipamientoInput: '',
      imagenesInput: '',
    };
  },
  watch: {
    initialData: {
      handler(newVal) {
        if (newVal && newVal._id) {
          this.form = { ...newVal };
          this.equipamientoInput = (newVal.equipamiento || []).join(', ');
          this.imagenesInput = (newVal.imagenes || []).join('\n');
        }
      },
      deep: true,
    },
  },
  mounted() {
    if (this.initialData && this.initialData._id) {
      this.form = { ...this.initialData };
      this.equipamientoInput = (this.initialData.equipamiento || []).join(', ');
      this.imagenesInput = (this.initialData.imagenes || []).join('\n');
    }
  },
  methods: {
    submitForm() {
      this.form.equipamiento = this.equipamientoInput
        .split(',')
        .map((e) => e.trim())
        .filter((e) => e);

      this.form.imagenes = this.imagenesInput
        .split('\n')
        .map((e) => e.trim())
        .filter((e) => e);

      if (!this.form.imagenes.length) {
        alert('Debes agregar al menos una imagen');
        return;
      }

      this.loading = true;
      this.$emit('submit', { ...this.form });
    },
    close() {
      this.$emit('close');
    },
  },
};
</script>

<style scoped>
.superhero-form-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}

.modal-content {
  position: relative;
  background: white;
  border-radius: 12px;
  padding: 24px;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h2 {
  margin: 0;
  font-size: 20px;
  color: #1a1a1a;
}

.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  transition: color 0.2s;
}

.modal-close:hover {
  color: #333;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.2s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 20px;
}

.btn-cancel,
.btn-submit {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-cancel {
  background: #eee;
  color: #333;
}

.btn-cancel:hover {
  background: #ddd;
}

.btn-submit {
  background: #667eea;
  color: white;
}

.btn-submit:hover:not(:disabled) {
  opacity: 0.9;
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .modal-content {
    padding: 16px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
