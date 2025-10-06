<template>
  <div class="max-w-6xl mx-auto p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Учетные записи</h1>
      <AddButton @click="addAccount" />
    </div>

    <HintBox />

    <!-- список юзеров -->
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <!-- Заголовки колонок -->
      <div class="bg-gray-50 px-6 py-3 grid grid-cols-12 gap-4 items-center">
        <div class="col-span-3 font-medium text-gray-700">Метки</div>
        <div class="col-span-2 font-medium text-gray-700">Тип записи</div>
        <div class="col-span-3 font-medium text-gray-700">Логин</div>
        <div class="col-span-3 font-medium text-gray-700">Пароль</div>
        <div class="col-span-1 font-medium text-gray-700"></div>
      </div>

      <!-- строки с полями -->
      <div v-if="accounts.length > 0" class="divide-y">
        <AccountRow 
          v-for="account in accounts" 
          :key="account.id"
          :account="account"
          @delete="deleteAccount(account.id)"
        />
      </div>

      <div v-else class="text-center py-12 text-gray-500">
        <p class="text-lg">Нет учетных записей</p>
        <p class="text-sm">Нажмите кнопку "+" чтобы добавить первую запись</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUsersStore } from '../../stores/usersStore'
import HintBox from '../ui/HintBox.vue'
import AddButton from '../ui/AddButton.vue'
import AccountRow from './AccountRow.vue'

const store = useUsersStore()
const accounts = computed(() => store.accounts)

const addAccount = () => {
  store.addAccount()
}

const deleteAccount = (id: string) => {
    if (confirm('Вы уверены, что хотите удалить эту запись?')) {
      store.deleteAccount(id)
    }
}
</script>
