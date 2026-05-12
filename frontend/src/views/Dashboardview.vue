<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app color="blue-darken-4">
      <v-list-item
        title="SMS"
        subtitle="Student Management"
        class="text-white py-4"
      >
        <template v-slot:prepend>
          <v-icon color="white" size="35">mdi-school</v-icon>
        </template>
      </v-list-item>

      <v-divider color="white"></v-divider>

      <v-list nav>
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :to="item.route"
          :prepend-icon="item.icon"
          :title="item.title"
          color="white"
          active-color="white"
          class="text-white"
        />
      </v-list>

      <template v-slot:append>
        <v-list-item
          prepend-icon="mdi-logout"
          title="Logout"
          class="text-white mb-2"
          @click="authStore.logout()"
        />
      </template>
    </v-navigation-drawer>

    <v-app-bar color="white" elevation="1">
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title class="font-weight-bold">Dashboard</v-toolbar-title>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container>
        <!-- Stats Cards -->
        <v-row class="mt-2">
          <v-col cols="12" sm="6" md="3"
            v-for="stat in stats"
            :key="stat.title"
          >
            <v-card rounded="xl" elevation="2">
              <v-card-text class="d-flex align-center pa-6">
                <v-icon
                  :color="stat.color"
                  size="50"
                  class="mr-4"
                >
                  {{ stat.icon }}
                </v-icon>
                <div>
                  <p class="text-grey text-body-2">{{ stat.title }}</p>
                  <p class="text-h4 font-weight-bold">{{ stat.value }}</p>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Welcome Card -->
        <v-row class="mt-4">
          <v-col cols="12">
            <v-card rounded="xl" elevation="2" color="blue-darken-4">
              <v-card-text class="pa-6 text-white">
                <h2 class="text-h5 font-weight-bold">
                  Welcome back, {{ authStore.user?.name }}! 👋
                </h2>
                <p class="mt-2 text-blue-lighten-4">
                  Manage your students, courses, grades and enrollments from here.
                </p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { studentAPI, courseAPI, gradeAPI, enrollmentAPI } from '../api'

const authStore = useAuthStore()
const drawer = ref(true)

const menuItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', route: '/dashboard' },
  { title: 'Students', icon: 'mdi-account-group', route: '/students' },
  { title: 'Courses', icon: 'mdi-book-open', route: '/courses' },
  { title: 'Grades', icon: 'mdi-chart-bar', route: '/grades' },
  { title: 'Enrollments', icon: 'mdi-clipboard-list', route: '/enrollments' }
]

const stats = ref([
  { title: 'Total Students', value: 0, icon: 'mdi-account-group', color: 'blue' },
  { title: 'Total Courses', value: 0, icon: 'mdi-book-open', color: 'green' },
  { title: 'Total Grades', value: 0, icon: 'mdi-chart-bar', color: 'orange' },
  { title: 'Enrollments', value: 0, icon: 'mdi-clipboard-list', color: 'purple' }
])

onMounted(async () => {
  try {
    const [students, courses, grades, enrollments] = await Promise.all([
      studentAPI.getAll(),
      courseAPI.getAll(),
      gradeAPI.getAll(),
      enrollmentAPI.getAll()
    ])
    stats.value[0].value = students.data.length
    stats.value[1].value = courses.data.length
    stats.value[2].value = grades.data.length
    stats.value[3].value = enrollments.data.length
  } catch (error) {
    console.error(error)
  }
})
</script>