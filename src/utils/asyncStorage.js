// IndexedDB wrapper for async storage
const DB_NAME = 'FutureTrackDB'
const DB_VERSION = 4

const STORES = {
  USERS: 'users',
  PROFILES: 'profiles',
  ATTENDANCE: 'attendance',
  RECOMMENDATIONS: 'recommendations',
  DEPARTMENTS: 'departments',
  COURSES: 'courses',
  RESULTS: 'results'
}

let db = null

const initDB = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db)
      return
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      db = request.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = event.target.result

      // Only create USERS store if it doesn't exist — never delete it (that would erase all accounts)
      if (!database.objectStoreNames.contains(STORES.USERS)) {
        const userStore = database.createObjectStore(STORES.USERS, { keyPath: 'id', autoIncrement: true })
        userStore.createIndex('email', 'email', { unique: true })
        userStore.createIndex('username', 'username', { unique: true })
      }

      if (!database.objectStoreNames.contains(STORES.PROFILES)) {
        database.createObjectStore(STORES.PROFILES, { keyPath: 'userId' })
      }

      if (!database.objectStoreNames.contains(STORES.ATTENDANCE)) {
        database.createObjectStore(STORES.ATTENDANCE, { keyPath: 'id', autoIncrement: true })
      }

      if (!database.objectStoreNames.contains(STORES.RECOMMENDATIONS)) {
        database.createObjectStore(STORES.RECOMMENDATIONS, { keyPath: 'userId' })
      }

      if (!database.objectStoreNames.contains(STORES.DEPARTMENTS)) {
        const departmentStore = database.createObjectStore(STORES.DEPARTMENTS, { keyPath: 'id', autoIncrement: true })
        departmentStore.createIndex('name', 'name', { unique: true })
      }

      if (!database.objectStoreNames.contains(STORES.COURSES)) {
        const courseStore = database.createObjectStore(STORES.COURSES, { keyPath: 'id', autoIncrement: true })
        courseStore.createIndex('departmentId', 'departmentId', { unique: false })
      }

      if (!database.objectStoreNames.contains(STORES.RESULTS)) {
        const resultsStore = database.createObjectStore(STORES.RESULTS, { keyPath: 'id', autoIncrement: true })
        resultsStore.createIndex('studentId', 'studentId', { unique: false })
      }
    }
  })
}

// Generic CRUD operations
export const asyncStorage = {
  async add(storeName, data) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.add(data)

      request.onsuccess = () => resolve(request.result)
      request.onerror = (e) => {
        e.preventDefault()
        reject(request.error)
      }
      transaction.onerror = () => reject(transaction.error)
      transaction.onabort = () => reject(transaction.error || new Error('Transaction aborted'))
    })
  },

  async get(storeName, key) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(key)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
      transaction.onerror = () => reject(transaction.error)
    })
  },

  async getAll(storeName) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.getAll()

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
      transaction.onerror = () => reject(transaction.error)
    })
  },

  async update(storeName, data) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.put(data)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
      transaction.onerror = () => reject(transaction.error)
      transaction.onabort = () => reject(transaction.error || new Error('Transaction aborted'))
    })
  },

  async delete(storeName, key) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.delete(key)

      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
      transaction.onerror = () => reject(transaction.error)
    })
  },

  async clearStore(storeName) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.clear()
      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
      transaction.onerror = () => reject(transaction.error)
    })
  },

  async getByIndex(storeName, indexName, value) {
    const database = await initDB()
    return new Promise((resolve, reject) => {
      const transaction = database.transaction([storeName], 'readonly')
      const store = transaction.objectStore(storeName)
      const index = store.index(indexName)
      const request = index.get(value)

      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
      transaction.onerror = () => reject(transaction.error)
    })
  }
}

export { STORES }
