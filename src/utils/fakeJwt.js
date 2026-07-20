// Lightweight mock JWT generator/parser for demo/local-auth purposes.
// In production, this is replaced by real tokens issued by the Spring Boot backend.

function b64(obj) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
}
function unb64(str) {
  return JSON.parse(decodeURIComponent(escape(atob(str))))
}

export function signToken(payload, expiresInSec = 60 * 60 * 8) {
  const header = { alg: 'HS256', typ: 'JWT' }
  const body = { ...payload, iat: Date.now(), exp: Date.now() + expiresInSec * 1000 }
  const sig = b64({ s: 'mock-signature-' + Math.random().toString(36).slice(2) })
  return `${b64(header)}.${b64(body)}.${sig}`
}

export function decodeToken(token) {
  try {
    const [, body] = token.split('.')
    const payload = unb64(body)
    if (payload.exp && Date.now() > payload.exp) return null
    return payload
  } catch {
    return null
  }
}
