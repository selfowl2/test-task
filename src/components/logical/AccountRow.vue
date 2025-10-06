<template>
  <div class="px-6 py-4 grid grid-cols-12 gap-4 items-center">
    <!-- метка -->
    <div class="col-span-3">
      <input
        v-model="accountLabels[id]"
        @input="saveLabels"
        maxlength="50"
        class="w-full px-3 py-2 bg-gray-50 rounded-md focus:outline-none focus:bg-white focus:shadow-sm transition-all"
        placeholder="метка1; метка2"
      />
    </div>

    <!-- тип записи -->
    <div class="col-span-2">
      <select
        v-model="account.type"
        @change="saveAccount"
        class="w-full px-3 py-2 bg-gray-50 rounded-md focus:outline-none focus:bg-white focus:shadow-sm transition-all"
      >
        <option value="Локальная">Локальная</option>
        <option value="LDAP">LDAP</option>
      </select>
    </div>

    <!-- логин -->
    <div class="col-span-3">
      <input
        v-model="account.login"
        @input="saveAccount"
        maxlength="100"
        class="w-full px-3 py-2 bg-gray-50 rounded-md focus:outline-none focus:bg-white focus:shadow-sm transition-all"
        placeholder="Введите логин"
      />
    </div>

    <!-- пароль -->
    <div class="col-span-3">
      <input
        v-if="account.type === 'Локальная'"
        v-model="account.password"
        @input="saveAccount"
        type="password"
        maxlength="100"
        class="w-full px-3 py-2 bg-gray-50 rounded-md focus:outline-none focus:bg-white focus:shadow-sm transition-all"
        placeholder="Введите пароль"
      />
      <div v-else class="text-gray-400 text-sm py-2">
      </div>
    </div>

    <!-- кнопка удаления -->
    <div class="col-span-1 flex justify-end">
      <button
      @click="$emit('delete')"
        class="text-red-500 hover:text-red-700 p-2"
        title="Удалить"
      >
        <img class="w-5 h-5 transition-all duration-300 scale-100 hover:scale-110 cursor-pointer" src="/icons/trash.svg" alt="Удалить" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUsersStore } from '../../stores/usersStore'

const props = defineProps<{
  account: any
}>()

const emit = defineEmits(['delete'])

const store = useUsersStore()
const accountLabels = ref<Record<string, string>>({})

const id = computed(() => props.account.id)

const saveAccount = () => {
  store.updateAccount(id.value, 'login', props.account.login)
  store.updateAccount(id.value, 'password', props.account.password)
  store.updateAccount(id.value, 'type', props.account.type)
}

const saveLabels = () => {
  const labelsString = accountLabels.value[id.value] || ''
  const labels = store.parseLabels(labelsString)
  store.updateAccount(id.value, 'labels', labels)
}
</script>
