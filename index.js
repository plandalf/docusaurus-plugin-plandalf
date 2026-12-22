const path = require('node:path')
const { settings } = require('./markup')
module.exports = function plandalf(context, options) {
  const input = { ...options }
  delete input.id
  const config = settings(input, 'docusaurus.config.js')
  return {
    name: 'docusaurus-plugin-plandalf',
    async contentLoaded({ actions }) {
      actions.setGlobalData(config)
    },
    getClientModules() {
      return config.loadOnEveryPage ? [path.join(__dirname, 'sitewide.mjs')] : []
    },
  }
}
