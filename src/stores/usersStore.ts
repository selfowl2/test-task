import { defineStore } from 'pinia'

export interface UserAccount {
  id: string
  labels: { text: string }[]
  type: 'LDAP' | 'Локальная'
  login: string
  password: string | null
}

export const useUsersStore = defineStore('users', {
  state: () => {
    const savedAccounts = localStorage.getItem('userAccounts')
    const accounts = savedAccounts ? JSON.parse(savedAccounts) : []
    
    return { 
      accounts: accounts as UserAccount[]
    }
  },
  actions: {
    addAccount() {
      const newAccount: UserAccount = {
        id: Date.now().toString(),
        labels: [],
        type: 'Локальная',
        login: '',
        password: ''
      }
      this.accounts.push(newAccount)
      this.saveUsers()
    },
    
    updateAccount(id: string, field: keyof UserAccount, value: any) {
      const account = this.accounts.find(acc => acc.id === id)
      if (account) {
        account[field] = value
        this.saveUsers()
      }
    },
    
    deleteAccount(id: string) {
      const index = this.accounts.findIndex(account => account.id === id)
      if (index !== -1) {
        this.accounts.splice(index, 1)
        this.saveUsers()
      }
    },
    
    parseLabels(labelsString: string): { text: string }[] {
      if (!labelsString.trim()) return []
      return labelsString.split(';').map(label => ({ text: label.trim() })).filter(label => label.text)
    },
    
    saveUsers() {
      localStorage.setItem('userAccounts', JSON.stringify(this.accounts))
    }
  }
})