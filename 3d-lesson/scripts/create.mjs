import { cpSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
if (process.argv.length !== 3) throw Error('Usage: node create.mjs NEW_DIRECTORY')
const dir = resolve(process.argv[2])
mkdirSync(dir)
cpSync(fileURLToPath(new URL('../assets/template/', import.meta.url)), dir, {
  recursive: true,
  force: false,
  errorOnExist: true,
})
console.log('Project created in', dir)
