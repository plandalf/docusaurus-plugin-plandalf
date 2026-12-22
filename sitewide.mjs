import globalData from '@generated/globalData'
import { load } from './client.js'
// The script waits for hydration: a Checkout drawn earlier would be thrown away.
export function onRouteDidUpdate() {
  const [config] = Object.values(globalData['docusaurus-plugin-plandalf'])
  load(config.src)
}
