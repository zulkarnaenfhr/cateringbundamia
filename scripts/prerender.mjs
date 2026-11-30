// Prerender React ke HTML statis supaya konten langsung terbaca mesin pencari.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const indexPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const html = readFileSync(indexPath, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('Placeholder <!--app-html--> tidak ditemukan')

writeFileSync(indexPath, html.replace('<!--app-html-->', render()))
rmSync(ssrDir, { recursive: true, force: true })
console.log('✓ Prerendered dist/index.html')
