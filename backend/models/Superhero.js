const mongoose = require('mongoose');

const superheroSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del superhéroe es requerido'],
      trim: true,
      minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
      maxlength: [100, 'El nombre no puede exceder 100 caracteres'],
    },
    nombreReal: {
      type: String,
      trim: true,
      maxlength: [100, 'El nombre real no puede exceder 100 caracteres'],
      default: null,
    },
    anioAparicion: {
      type: Number,
      min: [1938, 'El año de aparición debe ser 1938 o posterior'],
      max: [new Date().getFullYear(), 'El año no puede ser en el futuro'],
    },
    casa: {
      type: String,
      enum: {
        values: ['Marvel', 'DC'],
        message: 'La casa debe ser Marvel o DC',
      },
      required: [true, 'La casa (Marvel/DC) es requerida'],
    },
    biografia: {
      type: String,
      required: [true, 'La biografía es requerida'],
      minlength: [10, 'La biografía debe tener al menos 10 caracteres'],
      maxlength: [1000, 'La biografía no puede exceder 1000 caracteres'],
    },
    equipamiento: {
      type: [String],
      default: [],
      validate: {
        validator: function(arr) {
          return arr.every(item => typeof item === 'string' && item.trim().length > 0);
        },
        message: 'El equipamiento debe ser un array de strings no vacíos',
      },
    },
    imagenes: {
      type: [String],
      required: [true, 'Se requiere al menos una imagen'],
      validate: {
        validator: function(arr) {
          return arr.length >= 1 && arr.every(url => typeof url === 'string' && url.trim().length > 0);
        },
        message: 'Se requiere al menos una imagen válida',
      },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'superheroes',
  }
);

// Índices para optimización
superheroSchema.index({ nombre: 1 });
superheroSchema.index({ casa: 1 });
superheroSchema.index({ anioAparicion: 1 });

// Método para obtener información resumida
superheroSchema.methods.resumen = function() {
  return {
    id: this._id,
    nombre: this.nombre,
    nombreReal: this.nombreReal,
    casa: this.casa,
    anioAparicion: this.anioAparicion,
  };
};

// Método estático para obtener por casa
superheroSchema.statics.porCasa = function(casa) {
  return this.find({ casa });
};

module.exports = mongoose.model('Superhero', superheroSchema);
