// Site rule (Saad, 2026-12-21): no orphans anywhere. CSS text-wrap handles most browsers; this also binds the
// last two words of every text run with a non-breaking space, so no line can end on a lone word in any browser.
// It runs once React has rendered and again whenever text changes.
const skip = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT'])
const lastGap = /(\S) +(\S+\s*)$/

function fix(node: Text) {
  const parent = node.parentElement
  if (!parent || skip.has(parent.tagName) || parent.closest('code, pre')) return
  const data = node.data
  if (data.trim().split(/\s+/).length < 3) return
  const next = data.replace(lastGap, '$1\u00a0$2')
  if (next !== data) node.data = next
}

function sweep(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return fix(root as Text)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let n: Node | null
  while ((n = walker.nextNode())) fix(n as Text)
}

export default function noOrphans(root: HTMLElement) {
  sweep(root)
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'characterData') fix(r.target as Text)
      else r.addedNodes.forEach(sweep)
    }
  }).observe(root, { subtree: true, childList: true, characterData: true })
}
