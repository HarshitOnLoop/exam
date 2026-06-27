const API_URL = 'http://localhost:3000/bfhl'
const dataInput = document.getElementById('dataInput')
const submitBtn = document.getElementById('submitBtn')
const responseOutput = document.getElementById('responseOutput')
const statusText = document.getElementById('status')

const parseInput = (value) => {
  const text = value.trim()

  if (!text) return []
  
  try {
    const parsed = JSON.parse(text)
    if (Array.isArray(parsed)) return parsed
    if (Array.isArray(parsed?.data)) return parsed.data
  } catch {
    return text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  }
  return []
}

const show = (content) => {
  if (typeof content === 'string') {
    responseOutput.textContent = content
  } else {
    responseOutput.textContent = JSON.stringify(content, null, 2)
  }
}


const submitData = async () => {
  const data = parseInput(dataInput.value)
  if (!data.length) return show('Enter a JSON array or one edge per line.')

  statusText.textContent = 'Submitting...'
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data })
  })
  const text = await res.text()
  const json = text ? JSON.parse(text) : null
  if (!res.ok) return show(json?.error || text || `Server returned ${res.status}`)
  show(json)
  statusText.textContent = 'Success'
}

