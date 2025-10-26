import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import msgs from '../assets/msgs.json'

export const useMessages = defineStore('messages', () => {
  const messages = ref(msgs)
  const searchQuery = ref('')
  const currentMatchIndex = ref(0)
  const isCaseSensitive = ref(false)

  const matches = computed(() => {
    const query = isCaseSensitive.value ? searchQuery.value.trim() : searchQuery.value.toLowerCase().trim()
    if (!query) return []

    const foundMatches = []
    messages.value.forEach((message) => {
      if (message.from && (isCaseSensitive.value ? message.from.includes(query) : message.from.toLowerCase().includes(query))) {
        foundMatches.push({
          messageId: message.id,
          field: 'from',
          text: message.from,
        })
      }

      if (message.text && (isCaseSensitive.value ? message.text.includes(query) : message.text.toLowerCase().includes(query))) {
        foundMatches.push({
          messageId: message.id,
          field: 'text',
          text: message.text,
        })
      }

      if (message.created && (isCaseSensitive.value ? message.created.includes(query) : message.created.toLowerCase().includes(query))) {
        foundMatches.push({
          messageId: message.id,
          field: 'created',
          text: message.created,
        })
      }
    })

    return foundMatches
  })

  const matchCount = computed(() => matches.value.length)

  const hasMatches = computed(() => matchCount.value > 0)

  const currentMatch = computed(() => {
    if (!hasMatches.value) return null
    return matches.value[currentMatchIndex.value]
  })

  function setSearchQuery(query) {
    searchQuery.value = query
    currentMatchIndex.value = 0
  }

  function nextMatch() {
    if (!hasMatches.value) return
    currentMatchIndex.value = (currentMatchIndex.value + 1) % matchCount.value
  }

  function previousMatch() {
    if (!hasMatches.value) return
    currentMatchIndex.value =
      currentMatchIndex.value === 0
        ? matchCount.value - 1
        : currentMatchIndex.value - 1
  }

  function clearSearch() {
    searchQuery.value = ''
    currentMatchIndex.value = 0
  }

  return {
    messages,
    searchQuery,
    matches,
    matchCount,
    hasMatches,
    currentMatch,
    currentMatchIndex,
    isCaseSensitive,
    setSearchQuery,
    nextMatch,
    previousMatch,
    clearSearch,
  }
})
