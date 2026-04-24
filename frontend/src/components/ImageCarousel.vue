<template>
  <div class="carousel-container">
    <div class="carousel-viewer">
      <img :src="images[currentImageIndex]" :alt="`Image ${currentImageIndex + 1}`" class="carousel-image" />
      <div class="carousel-counter">
        {{ currentImageIndex + 1 }} / {{ images.length }}
      </div>
    </div>
    <div class="carousel-controls">
      <button
        class="carousel-button prev"
        @click="previousImage"
        :disabled="images.length <= 1"
      >
        ◀
      </button>
      <div class="carousel-thumbnails">
        <button
          v-for="(img, idx) in images"
          :key="idx"
          class="carousel-thumbnail"
          :class="{ active: idx === currentImageIndex }"
          @click="currentImageIndex = idx"
        >
          <img :src="img" :alt="`Thumbnail ${idx + 1}`" />
        </button>
      </div>
      <button
        class="carousel-button next"
        @click="nextImage"
        :disabled="images.length <= 1"
      >
        ▶
      </button>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    images: {
      type: Array,
      required: true,
      validator: (arr) => arr.length > 0,
    },
  },
  data() {
    return {
      currentImageIndex: 0,
    };
  },
  methods: {
    nextImage() {
      if (this.currentImageIndex < this.images.length - 1) {
        this.currentImageIndex++;
      } else {
        this.currentImageIndex = 0;
      }
    },
    previousImage() {
      if (this.currentImageIndex > 0) {
        this.currentImageIndex--;
      } else {
        this.currentImageIndex = this.images.length - 1;
      }
    },
  },
};
</script>

<style scoped>
.carousel-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: white;
  padding: 16px;
  border-radius: 12px;
}

.carousel-viewer {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #f0f0f0;
  border-radius: 8px;
  overflow: hidden;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-counter {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.carousel-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.carousel-button {
  background: #667eea;
  color: white;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.carousel-button:hover:not(:disabled) {
  background: #764ba2;
}

.carousel-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.carousel-thumbnails {
  display: flex;
  gap: 8px;
  flex: 1;
  overflow-x: auto;
  padding: 4px 0;
}

.carousel-thumbnail {
  flex-shrink: 0;
  width: 50px;
  height: 50px;
  border: 2px solid transparent;
  border-radius: 6px;
  padding: 0;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.2s;
}

.carousel-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-thumbnail.active {
  border-color: #667eea;
}

.carousel-thumbnail:hover {
  border-color: #764ba2;
}
</style>
