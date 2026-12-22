// Keep block elements out of paragraphs and report the original Markdown path.
module.exports = function plandalfMarkdown() {
  return (tree, file) => {
    function visit(node) {
      if (!node.children) return
      for (const child of node.children) {
        if (
          child.type.startsWith('mdxJsx') &&
          ['BuyButton', 'Checkout', 'DeadlineTimer'].includes(child.name)
        ) {
          child.attributes.push({
            type: 'mdxJsxAttribute',
            name: 'plandalfFile',
            value: file.path.replace(process.cwd() + '/', ''),
          })
          if (node.type === 'paragraph') {
            node.type = 'mdxJsxFlowElement'
            node.name = 'div'
            node.attributes = []
          }
        }
        visit(child)
      }
    }
    visit(tree)
  }
}
