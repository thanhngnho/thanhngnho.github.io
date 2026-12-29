// Build one portable file, including typefaces, charts and downloads.
import { build } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
const { output } = await build({
  build: {
    write: false,
    assetsInlineLimit: 2000000,
    cssCodeSplit: false,
    rollupOptions: { input: 'portfolio.html' },
  },
})
const html = output.find((x) => x.fileName === 'portfolio.html').source
const js = output.find((x) => x.type === 'chunk').code
const css = output.find((x) => x.fileName.endsWith('.css')).source
const page = html
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(
    '</body>',
    () =>
      '<script type="module">' +
      js.replaceAll('</script', '<\\/script') +
      '</script></body>',
  )
if (page.includes('/assets/') || !page.includes('<style>'))
  throw Error('Missing assets')
const notices = ['THIRD-PARTY.txt', 'Plotly-LICENSE.txt']
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n')
writeFileSync(
  'index.html',
  page + '\n<!--\n' + notices.replaceAll('-->', '-- >') + '\n-->\n',
)
