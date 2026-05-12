<template>
  <v-app>
    <v-main class="bg-blue-darken-4">
      <v-container fluid class="fill-height">
        <v-row align="center" justify="center">
          <v-col cols="12" sm="8" md="4">
            <v-card class="pa-6 rounded-xl elevation-12">
              <!-- Logo -->
              <div class="text-center mb-6">
                <v-icon size="60" color="blue-darken-4">mdi-school</v-icon>
                <h1 class="text-h4 font-weight-bold mt-2">SMS</h1>
                <p class="text-grey">Student Management System</p>
              </div>

              <!-- Error Alert -->
              <v-alert
                v-if="authStore.error"
                type="error"
                class="mb-4"
                closable
              >
                {{ authStore.error }}
              </v-alert>

              <!-- Login Form -->
              <v-form @submit.prevent="handleLogin">
                <v-text-field
                  v-model="email"
                  label="Email"
                  type="email"
                  prepend-inner-icon="mdi-email"
                  variant="outlined"
                  class="mb-3"
                  required
                />

                <v-text-field
                  v-model="password"
                  label="Password"
                  :type="showPassword ? 'text' : 'password'"
                  prepend-inner-icon="mdi-lock"
                  :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                  @click:append-inner="showPassword = !showPassword"
                  variant="outlined"
                  class="mb-4"
                  required
                />

                <v-btn
                  type="submit"
                  color="blue-darken-4"
                  size="large"
                  block
                  :loading="authStore.loading"
                >
                  Login
                </v-btn>
              </v-form>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

const handleLogin = async () => {
  await authStore.login({
    email: email.value,
    password: password.value
  })
}
</script>