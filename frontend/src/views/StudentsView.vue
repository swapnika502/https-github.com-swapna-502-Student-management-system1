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
      <v-toolbar-title class="font-weight-bold">Students</v-toolbar-title>
      <template v-slot:append>
        <v-btn
          color="blue-darken-4"
          prepend-icon="mdi-plus"
          class="mr-3"
          @click="openDialog()"
        >
          Add Student
        </v-btn>
      </template>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <v-container>
        <!-- Search -->
        <v-row class="mt-2">
          <v-col cols="12" md="6">
            <v-text-field
              v-model="search"
              prepend-inner-icon="mdi-magnify"
              label="Search students..."
              variant="outlined"
              bg-color="white"
              hide-details
              rounded="lg"
            />
          </v-col>
        </v-row>

        <!-- Students Table -->
        <v-card class="mt-4" rounded="xl" elevation="2">
          <v-data-table
            :headers="headers"
            :items="students"
            :search="search"
            :loading="loading"
          >
            <template v-slot:item.status="{ item }">
              <v-chip
                :color="item.status === 'active' ? 'green' : 'red'"
                size="small"
              >
                {{ item.status }}
              </v-chip>
            </template>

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
                @click="deleteStudent(item.id)"
              />
            </template>
          </v-data-table>
        </v-card>
      </v-container>
    </v-main>

    <!-- Add/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="600">
      <v-card rounded="xl">
        <v-card-title class="pa-6 bg-blue-darken-4 text-white">
          {{ editMode ? 'Edit Student' : 'Add New Student' }}
        </v-card-title>
        <v-card-text class="pa-6">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.name"
                label="Full Name"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.email"
                label="Email"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.phone"
                label="Phone"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.rollNumber"
                label="Roll Number"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.dateOfBirth"
                label="Date of Birth"
                type="date"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="form.gender"
                label="Gender"
                :items="['male', 'female', 'other']"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12">
              <v-text-field
                v-model="form.address"
                label="Address"
                variant="outlined"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="form.status"
                label="Status"
                :items="['active', 'inactive']"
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
            @click="saveStudent"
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
import { studentAPI } from '../api'

const authStore = useAuthStore()
const drawer = ref(true)
const dialog = ref(false)
const editMode = ref(false)
const loading = ref(false)
const search = ref('')
const students = ref([])
const editId = ref(null)

const menuItems = [
  { title: 'Dashboard', icon: 'mdi-view-dashboard', route: '/dashboard' },
  { title: 'Students', icon: 'mdi-account-group', route: '/students' },
  { title: 'Courses', icon: 'mdi-book-open', route: '/courses' },
  { title: 'Grades', icon: 'mdi-chart-bar', route: '/grades' },
  { title: 'Enrollments', icon: 'mdi-clipboard-list', route: '/enrollments' }
]

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Email', key: 'email' },
  { title: 'Phone', key: 'phone' },
  { title: 'Roll Number', key: 'rollNumber' },
  { title: 'Gender', key: 'gender' },
  { title: 'Status', key: 'status' },
  { title: 'Actions', key: 'actions', sortable: false }
]

const form = ref({
  name: '',
  email: '',
  phone: '',
  rollNumber: '',
  dateOfBirth: '',
  gender: '',
  address: '',
  status: 'active'
})

const fetchStudents = async () => {
  loading.value = true
  try {
    const response = await studentAPI.getAll()
    students.value = response.data
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const openDialog = (student = null) => {
  if (student) {
    editMode.value = true
    editId.value = student.id
    form.value = { ...student }
  } else {
    editMode.value = false
    editId.value = null
    form.value = {
      name: '', email: '', phone: '',
      rollNumber: '', dateOfBirth: '',
      gender: '', address: '', status: 'active'
    }
  }
  dialog.value = true
}

const saveStudent = async () => {
  loading.value = true
  try {
    if (editMode.value) {
      await studentAPI.update(editId.value, form.value)
    } else {
      await studentAPI.create(form.value)
    }
    dialog.value = false
    fetchStudents()
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const deleteStudent = async (id) => {
  if (confirm('Are you sure you want to delete this student?')) {
    try {
      await studentAPI.delete(id)
      fetchStudents()
    } catch (error) {
      console.error(error)
    }
  }
}

onMounted(() => {
  fetchStudents()
})
</script>