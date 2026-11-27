// Videos inserted with the admin editor's "media" button are saved as
// <oembed url="...">, which browsers do not display. These helpers turn
// YouTube and Vimeo URLs into players; any other URL becomes a plain link.

/** Embeddable player URL for a YouTube/Vimeo address, or null. */
export function videoEmbedUrl(raw) {
  let url
  try {
    url = new URL(raw)
  } catch {
    return null
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null

  const host = url.hostname.replace(/^(www\.|m\.)/, '')

  let youtubeId = null
  if (host === 'youtu.be') {
    youtubeId = url.pathname.slice(1).split('/')[0]
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') {
      youtubeId = url.searchParams.get('v')
    } else {
      const match = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)
      if (match) youtubeId = match[1]
    }
  }
  if (youtubeId && /^[A-Za-z0-9_-]{6,20}$/.test(youtubeId)) {
    // Privacy-enhanced mode: no tracking cookies until the visitor presses play.
    return `https://www.youtube-nocookie.com/embed/${youtubeId}`
  }

  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const match = url.pathname.match(/(?:^|\/)(\d{5,12})(?:\/|$)/)
    if (match) return `https://player.vimeo.com/video/${match[1]}?dnt=1`
  }

  return null
}

/** Replace every <oembed url> inside `root` with a player or a link. */
export function renderEmbeds(root) {
  if (!root) return

  root.querySelectorAll('oembed[url]').forEach((element) => {
    const raw = element.getAttribute('url')
    const src = videoEmbedUrl(raw)
    let replacement

    if (src) {
      replacement = document.createElement('div')
      replacement.className = 'video-embed'
      const iframe = document.createElement('iframe')
      iframe.src = src
      iframe.title = 'Vídeo'
      iframe.loading = 'lazy'
      iframe.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen'
      iframe.allowFullscreen = true
      iframe.referrerPolicy = 'strict-origin-when-cross-origin'
      replacement.appendChild(iframe)
    } else {
      let url = null
      try {
        url = new URL(raw)
      } catch {
        // not a URL: drop it
      }
      if (url && (url.protocol === 'https:' || url.protocol === 'http:')) {
        replacement = document.createElement('a')
        replacement.href = url.href
        replacement.textContent = url.href
        replacement.target = '_blank'
        replacement.rel = 'noopener noreferrer'
      } else {
        replacement = document.createTextNode('')
      }
    }

    element.replaceWith(replacement)
  })
}
