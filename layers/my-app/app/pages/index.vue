<script setup lang="ts">
import { required, minLength, email } from '@regle/rules'

const { r$ } = useRegle(
  { name: '', email: '' },
  {
    name: { required, minLength: minLength(3) },
    email: { required, email }
  }
)

async function submit() {
  const { valid } = await r$.$validate()
  if (valid) {
    alert(`Submitted! Name: ${r$.$value.name}, Email: ${r$.$value.email}`)
  }
}
</script>

<template>
  <div class="max-w-md mx-auto mt-10 space-y-4">
    <h1 class="text-2xl font-bold">My Form</h1>

    <div>
      <label class="block text-sm font-medium">Name</label>
      <input
        v-model="r$.$value.name"
        type="text"
        class="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
        @blur="r$.name.$touch()"
      >
      <p v-if="r$.name.$error" class="text-red-500 text-sm mt-1">
        {{ r$.name.$errors[0] }}
      </p>
    </div>

    <div>
      <label class="block text-sm font-medium">Email</label>
      <input
        v-model="r$.$value.email"
        type="email"
        class="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
        @blur="r$.email.$touch()"
      >
      <p v-if="r$.email.$error" class="text-red-500 text-sm mt-1">
        {{ r$.email.$errors[0] }}
      </p>
    </div>

    <button
      class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      @click="submit"
    >
      Submit
    </button>
  </div>
</template>
