<template>
  <div class="editor">
    <div class="editor-card">
      <div class="editor-content">
        <h2 class="editor-title">Create New Advertisement</h2>

        <form @submit.prevent="handleSubmit" class="editor-form">
          <div class="form-group">
            <label for="text" class="form-label">Advertisement Text</label>
            <div class="form-input-wrapper">
              <textarea
                id="text"
                v-model="form.text"
                rows="3"
                class="form-textarea"
                placeholder="Enter your advertisement text here..."
                required
              ></textarea>
            </div>
            <p class="form-help">
              Write compelling text that will attract your audience.
            </p>
          </div>

          <div class="form-group">
            <label class="form-label">Advertisement Image</label>
            <div
              class="upload-area"
              :class="{ 'has-image': form.image, 'dragging': isDragging }"
              @dragenter.prevent="handleDragEnter"
              @dragover.prevent="handleDragOver"
              @dragleave.prevent="handleDragLeave"
              @drop.prevent="handleDrop"
              @click="fileInput?.click()"
            >
              <div class="upload-content">
                <svg
                  v-if="!form.image"
                  class="upload-icon"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div class="upload-text" for="image">
                  <span class="upload-button">Upload a file</span>
                  <input
                    id="image"
                    type="file"
                    ref="fileInput"
                    @change="handleFileChange"
                    accept="image/png, image/jpeg, image/gif"
                    class="hidden"
                    required
                  />
                </div>
                <p class="upload-hint">
                  PNG, JPG, GIF up to 2MB
                </p>
              </div>
            </div>
            <div v-if="form.image" class="image-preview">
              <div class="preview-container">
                <img
                  :src="imagePreview"
                  alt="Preview"
                  class="preview-image"
                />
                <button
                  type="button"
                  @click="removeImage"
                  class="remove-button"
                >
                  <svg
                    class="remove-icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div class="form-actions">
            <button
              type="submit"
              :disabled="isSubmitting"
              class="submit-button"
            >
              <svg
                v-if="isSubmitting"
                class="loading-icon"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="loading-circle"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="loading-path"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {{
                  isSubmitting
                    ? "Creating..."
                    : "Create Advertisement"
              }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { AdService } from "../services/ad";

const router = useRouter();
const fileInput = ref<HTMLInputElement | null>(null);
const isSubmitting = ref(false);
const imagePreview = ref<string>("");
const isDragging = ref(false);

const form = reactive({
  text: "",
  image: null as File | null,
});

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    form.image = target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target?.result as string;
    };
    reader.readAsDataURL(target.files[0]);
  }
};

const removeImage = () => {
  form.image = null;
    imagePreview.value = "";
  if (fileInput.value) {
    fileInput.value.value = "";
  }
};

const handleDragEnter = (e: DragEvent) => {
  isDragging.value = true;
};

const handleDragOver = (e: DragEvent) => {
  e.preventDefault();
  isDragging.value = true;
};

const handleDragLeave = (e: DragEvent) => {
  isDragging.value = false;
};

const handleDrop = (e: DragEvent) => {
  isDragging.value = false;
  const files = e.dataTransfer?.files;
  if (files && files.length > 0) {
    const file = files[0];
    if (file.type.startsWith('image/')) {
      form.image = file;
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreview.value = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
};

const handleSubmit = async () => {
  if (!form.image) return;

  isSubmitting.value = true;

  try {
    const data = await AdService.createAd(form.text, form.image);

    router.push(`/app/ad/${data.ad.id}`);
  } catch (error) {
      console.error("Error creating ad:", error);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.editor {
  max-width: 42rem;
  margin: 0 auto;
}

.editor-card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
}

.editor-content {
  padding: 1.5rem;
}

.editor-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #111827;
  margin-bottom: 1.5rem;
}

.editor-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.form-input-wrapper {
  margin-top: 0.25rem;
}

.form-textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  transition: border-color 0.2s;
}

.form-textarea:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.1);
}

.form-input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.375rem;
    font-size: 0.875rem;
}

.form-input:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.1);
}

.form-help {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.upload-area {
  margin-top: 0.25rem;
  cursor: pointer;
  display: flex;
  justify-content: center;
  padding: 1.5rem;
  border: 2px dashed #d1d5db;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
}

.upload-area.dragging {
  border-color: #4f46e5;
  background-color: rgba(79, 70, 229, 0.05);
}

.upload-content {
  text-align: center;
}

.upload-icon {
  width: 3rem;
  height: 3rem;
  color: #9ca3af;
  margin: 0 auto;
}

.upload-text {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #4b5563;
  position: relative;
  cursor: pointer;
}

.upload-button {
  color: #4f46e5;
  font-weight: 500;
}

.upload-hint {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  color: #6b7280;
}

.hidden {
    opacity: 0;
    position: absolute;
    left: 0;
}

.image-preview {
  margin-top: 1rem;
}

.preview-container {
  position: relative;
  border-radius: 0.5rem;
  overflow: hidden;
}

.preview-image {
  width: 100%;
  height: 12rem;
  object-fit: cover;
}

.remove-button {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.25rem;
  background-color: #ef4444;
  color: white;
    border-radius: 100%;
    height: 2rem;
    width: 2rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
}

.remove-button:hover {
  background-color: #dc2626;
}

.remove-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
}

.submit-button {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  background-color: #4f46e5;
  color: white;
  font-size: 0.875rem;
  font-weight: 500;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-button:hover:not(:disabled) {
  background-color: #4338ca;
}

.submit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-icon {
  width: 1rem;
  height: 1rem;
  margin-right: 0.5rem;
  animation: spin 1s linear infinite;
}

.loading-circle {
  opacity: 0.25;
}

.loading-path {
  opacity: 0.75;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
