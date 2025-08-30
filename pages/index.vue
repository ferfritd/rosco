<template>
  <div class="min-h-screen bg-black text-gray-100 flex items-center justify-center p-4">
    <div class="w-full max-w-4xl h-full flex flex-col justify-center bg-gray-900 rounded-2xl shadow-2xl p-8">
      <h1 class="text-4xl font-extrabold text-center mb-8 text-teal-300">
        📘 Diccionario
      </h1>

      <div v-if="loading" class="text-center flex-1 flex items-center justify-center">
        <p class="animate-pulse text-lg text-gray-300">⏳ Cargando palabras...</p>
      </div>

      <div v-else-if="currentWord" class="space-y-8 flex-1 flex flex-col justify-center">
        <!-- Letra o contiene -->
        <h2
          class="text-7xl font-extrabold text-center tracking-wide drop-shadow-lg"
          :class="currentWord.posicion === 'empieza' ? 'text-white' : 'text-gray-100'"
        >
          <span v-if="currentWord.posicion === 'empieza'">
            {{ currentWord.letra.toUpperCase() }}
          </span>
          <span v-else>
            Contiene {{ currentWord.letra.toUpperCase() }}
          </span>
        </h2>

        <!-- Definiciones -->
        <div class="bg-gray-800 rounded-lg p-6 shadow-inner overflow-y-auto max-h-[40vh]">
          <h3 class="text-xl font-semibold text-teal-300 mb-3">Definiciones</h3>
          <ul class="list-disc list-inside space-y-4 text-2xl leading-relaxed">
            <li v-for="(def, i) in currentWord.definiciones" :key="i">
                {{ def }}
            </li>
        </ul>


        </div>

        <!-- Botón develar -->
        <div class="text-center">
          <button
            v-if="!showWord"
            @click="showWord = true"
            class="px-8 py-3 bg-green-600 text-white text-lg font-bold rounded-lg shadow-md hover:bg-green-700 transition"
          >
            Develar palabra
          </button>

          <div v-else class="mt-4 text-center">
            <h3 class="text-4xl font-bold text-teal-200 drop-shadow-lg">
              ✅ {{ currentWord.palabra }}
            </h3>
          </div>
        </div>

        <!-- Contador -->
        <p class="text-center text-gray-400 text-lg">
          Palabra {{ index + 1 }} de {{ palabras.length }}
        </p>

        <!-- Botón próxima -->
        <div class="text-center">
          <button
            @click="nextWord"
            class="px-8 py-3 bg-blue-600 text-white text-lg font-bold rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            Próxima palabra ➡️
          </button>
        </div>
      </div>

      <div v-else class="flex-1 flex items-center justify-center">
        <p class="text-green-400 font-semibold text-xl">✅ No hay más palabras.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const palabras = ref([])
const index = ref(0)
const skip = ref(0)
const limit = 20
const loading = ref(true)
const showWord = ref(false)

const currentWord = computed(() => palabras.value[index.value])

async function cargarPalabras() {
  loading.value = true
  const nuevos = await $fetch(`/api/palabras?skip=${skip.value}&limit=${limit}`)
  if (Array.isArray(nuevos) && nuevos.length > 0) {
    palabras.value.push(...nuevos)
    skip.value += limit
  }
  loading.value = false
}

async function nextWord() {
  index.value++
  showWord.value = false
  if (index.value >= palabras.value.length) {
    await cargarPalabras()
  }
}

onMounted(async () => {
  await cargarPalabras()
})
</script>
