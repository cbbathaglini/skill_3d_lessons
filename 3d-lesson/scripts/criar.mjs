import { cpSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
if (process.argv.length !== 3) throw Error('Uso: node criar.mjs DIRETORIO_NOVO')
const dir = resolve(process.argv[2])
mkdirSync(dir)
cpSync(fileURLToPath(new URL('../assets/modelo/', import.meta.url)), dir, {
  recursive: true,
  force: false,
  errorOnExist: true,
})
console.log('Projeto criado em', dir)
