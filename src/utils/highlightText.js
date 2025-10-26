/**
 * Escapes HTML special characters to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} HTML-safe string
 */
function escapeHtml(text) {
  const htmlEscapeMap = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  }
  return text.replace(/[&<>"'/]/g, (char) => htmlEscapeMap[char])
}

/**
 * Highlights search query in text and returns HTML string
 * @param {string} text - The text to highlight
 * @param {string} query - The search query
 * @param {boolean} isCurrent - Whether this is the current active match
 * @param {boolean} caseSensitive - Whether to match case-sensitively
 * @returns {string} HTML string with highlighted matches (XSS-safe)
 */
export function highlightText(text, query, isCurrent = false, caseSensitive = false) {
  if (!query || !text) {
    return text
  }

  const escapedText = escapeHtml(text)
  const escapedQuery = escapeHtml(query)

  const flags = caseSensitive ? 'g' : 'gi'
  const regex = new RegExp(`(${escapeRegex(escapedQuery)})`, flags)
  const highlightClass = isCurrent
    ? 'bg-orange-400 text-black font-semibold px-0.5 rounded'
    : 'bg-yellow-300 text-black px-0.5 rounded'

  return escapedText.replace(regex, `<mark class="${highlightClass}">$1</mark>`)
}

/**
 * Escapes special regex characters in a string
 * @param {string} string - String to escape
 * @returns {string} Escaped string
 */
function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
