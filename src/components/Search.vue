<script setup>
import { useMessages } from '../stores/messages'
import { ref, watch } from 'vue'
import SearchIcon from '../assets/icons/search.svg'
import ChevronUpIcon from '../assets/icons/chevron-up.svg'
import ChevronDownIcon from '../assets/icons/chevron-down.svg'
import CloseIcon from '../assets/icons/close.svg'

const messagesStore = useMessages()
const localSearch = ref('')

let debounceTimeout = null
watch(localSearch, (newValue) => {
  clearTimeout(debounceTimeout)
  debounceTimeout = setTimeout(() => {
    messagesStore.setSearchQuery(newValue)
  }, 300)
})

function handleClear() {
  localSearch.value = ''
  messagesStore.clearSearch()
}

function handleKeydown(event) {
  if (event.key === 'Enter') {
    event.preventDefault()
    if (event.shiftKey) {
      messagesStore.previousMatch()
    } else {
      messagesStore.nextMatch()
    }
  } else if (event.key === 'Escape') {
    handleClear()
  }
}
</script>

<template>
  <div class="flex items-center gap-x-2 bg-gray-50 rounded-lg p-2 border border-gray-200">
    <img :src="SearchIcon" alt="Search" class="h-5 w-5 text-gray-400" />

    <input
      type="text"
      v-model="localSearch"
      @keydown="handleKeydown"
      placeholder="Find in messages..."
      class="flex-grow bg-transparent border-none focus:outline-none text-sm"
    />

    <div
      v-if="messagesStore.searchQuery"
      class="flex items-center gap-x-2 text-sm text-gray-600"
    >
      <template v-if="messagesStore.hasMatches">
        <span class="whitespace-nowrap">
          {{ messagesStore.currentMatchIndex + 1 }} / {{ messagesStore.matchCount }}
        </span>
        <div class="flex gap-x-1">
          <button
            @click="messagesStore.previousMatch()"
            class="p-1 hover:bg-gray-200 rounded transition-colors"
            title="Previous (Shift+Enter)"
          >
            <img :src="ChevronUpIcon" alt="Previous" class="h-4 w-4" />
          </button>
          <button
            @click="messagesStore.nextMatch()"
            class="p-1 hover:bg-gray-200 rounded transition-colors"
            title="Next (Enter)"
          >
            <img :src="ChevronDownIcon" alt="Next" class="h-4 w-4" />
          </button>
        </div>
      </template>
      <span v-else class="text-red-500">No results</span>
    </div>

    <button
      @click="messagesStore.isCaseSensitive = !messagesStore.isCaseSensitive"
      :class="{
        'bg-blue-500 text-white': messagesStore.isCaseSensitive,
        'bg-gray-200 text-gray-700': !messagesStore.isCaseSensitive
      }"
      class="px-2 py-1 rounded text-sm font-semibold hover:opacity-80 transition-all"
      title="Toggle case-sensitive search"
    >
      Aa
    </button>

    <button
      v-if="localSearch"
      @click="handleClear"
      class="p-1 hover:bg-gray-200 rounded transition-colors"
      title="Clear (Esc)"
    >
      <img :src="CloseIcon" alt="Clear" class="h-4 w-4 text-gray-500" />
    </button>
  </div>
</template>