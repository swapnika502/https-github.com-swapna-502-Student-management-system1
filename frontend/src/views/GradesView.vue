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
      <v-toolbar-title class="font-weight-bold">Grades</v-toolbar-title>
      <template v-slot:append>
        <v-btn
          color="blue-darken-4"
          prepend-icon="mdi-plus"
          class="mr-3"
          @click="openDialog()"
        >
          Add Grade
        </v-btn>
      </template>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container>
        <!-- Grades Table -->
        <v-card class="mt-4" rounded="xl" elevation="2">
          <v-data-table
            :headers="headers"
            :items="grades"
            :loading="loading"
          >
            <template v-slot:item.actions="{ item }">
              <v-btn
                icon="mdi-pencil"
                size="small"
                color="blue"
                variant="text"
                @click="openDialog(item)"
              />
              <v-btn
                icon="mdi-delete"
                size="small"
                color="red"
                variant="text"
                @click="deleteGrade(item.id)"
              />
            </template>
          </v-data-table>
        </v-card>
      </v-container>
    </v-main>

    <!-- Add/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card rounded="xl">
        <v-card-title class="pa-6 bg-blue-darken-4 text-white">
          {{ editMode ? 'Edit Grade' : 'Add New Grade' }}
        </v-card-title>
        <v-card-text class="pa-6">
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="form.studentId"
                label="Student ID"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="form.courseId"
                label="Course ID"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.marks"
                label="Marks"
                type="number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.grade"
                label="Grade (A/B/C)"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="form.semester"
                label="Semester"
                variant="outlined"
              />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn @click="dialog = false">Cancel</v-btn>
          <v-btn
            color="blue-darken-4"
            @click="saveGrade"
            :loading="loading"
          >
            {{ editMode ? 'Update' : 'Save' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { gradeAPI } from '../api'

const authStore = useAuthStore()
const drawer = ref(true)
const dialog = ref(false)
const editMode = ref(false)
const loading = ref(false)
const grades = ref([])
const editId = ref(null)

const menuItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', route: '/dashboard' },
  { title: 'Students', icon: 'mdi-account-group', route: '/students' },
  { title: 'Courses', icon: 'mdi-book-open', route: '/courses' },
  { title: 'Grades', icon: 'mdi-chart-bar', route: '/grades' },
  { title: 'Enrollments', icon: 'mdi-clipboard-list', route: '/enrollments' }
]

const headers = [
  { title: 'Student ID', key: 'studentId' },
  { title: 'Course ID', key: 'courseId' },
  { title: 'Marks', key: 'marks' },
  { title: 'Grade', key: 'grade' },
  { title: 'Semester', key: 'semester' },
  { title: 'Actions', key: 'actions', sortable: false }
]

const form = ref({
  studentId: '',
  courseId: '',
  marks: '',
  grade: '',
  semester: ''
})

const fetchGrades = async () => {
  loading.value = true
  try {
    const response = await gradeAPI.getAll()
    grades.value = response.data
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const openDialog = (grade = null) => {
  if (grade) {
    editMode.value = true
    editId.value = grade.id
    form.value = { ...grade }
  } else {
    editMode.value = false
    editId.value = null
    form.value = {
      studentId: '', courseId: '',
      marks: '', grade: '', semester: ''
    }
  }
  dialog.value = true
}

const saveGrade = async () => {
  loading.value = true
  try {
    if (editMode.value) {
      await gradeAPI.update(editId.value, form.value)
    } else {
      await gradeAPI.create(form.value)
    }
    dialog.value = false
    fetchGrades()
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const deleteGrade = async (id) => {
  if (confirm('Are you sure you want to delete this grade?')) {
    try {
      await gradeAPI.delete(id)
      fetchGrades()
    } catch (error) {
      console.error(error)
    }
  }
}

onMounted(() => {
  fetchGrades()
})
</script>