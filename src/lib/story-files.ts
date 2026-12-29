import { unzipSync, strFromU8 } from 'fflate'

export const MAX_STORY_FILE_BYTES = 5 * 1024 * 1024

/** Read a .txt or .docx file into plain story text, entirely in the browser. */
export async function readStoryFile(file: File): Promise<string> {
  if (file.size > MAX_STORY_FILE_BYTES) {
    throw new Error('That file is larger than 5 MB. Try a shorter story or paste the text directly.')
  }
  const name = file.name.toLowerCase()
  if (name.endsWith('.txt') || file.type === 'text/plain') {
    return (await file.text()).trim()
  }
  if (name.endsWith('.docx')) {
    return extractDocxText(new Uint8Array(await file.arrayBuffer()))
  }
  if (name.endsWith('.doc')) {
    throw new Error('Old .doc files are not supported. Save it as .docx or .txt and try again.')
  }
  throw new Error('Please upload a .txt or .docx file.')
}

function extractDocxText(bytes: Uint8Array) {
  let files: Record<string, Uint8Array>
  try {
    files = unzipSync(bytes, { filter: (f) => f.name === 'word/document.xml' })
  } catch {
    throw new Error('This DOCX file could not be opened. It may be damaged or password-protected.')
  }
  const xml = files['word/document.xml']
  if (!xml) throw new Error('No document text was found inside this DOCX file.')

  const doc = new DOMParser().parseFromString(strFromU8(xml), 'application/xml')
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
  const paragraphs = Array.from(doc.getElementsByTagNameNS(W, 'p'))
    .map((p) => {
      let out = ''
      p.querySelectorAll('*').forEach((node) => {
        if (node.namespaceURI !== W) return
        if (node.localName === 't') out += node.textContent ?? ''
        else if (node.localName === 'tab') out += ' '
        else if (node.localName === 'br') out += '\n'
      })
      return out.trim()
    })
    .filter(Boolean)

  const text = paragraphs.join('\n\n').trim()
  if (!text) throw new Error('This DOCX file does not contain any readable text.')
  return text
}
