/** Byline of an article; "Borrado" when its author's account was deleted. */
export function authorName(article) {
  return article?.user?.name || 'Borrado'
}

export function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return isNaN(date) ? '' : date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
}
