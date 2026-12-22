import React from 'react'
import { usePluginData } from '@docusaurus/useGlobalData'
import { useLocation } from '@docusaurus/router'
import { element } from './markup.js'
import { load } from './client.js'
function component(kind) {
  return function Plandalf({ plandalfFile, ...props }) {
    const config = usePluginData('docusaurus-plugin-plandalf')
    const { pathname } = useLocation()
    const [tag, attrs, label, align] = element(
      kind,
      props,
      config,
      plandalfFile || pathname + ' (MDX)',
    )
    React.useEffect(() => {
      load(config.src)
    }, [config.src])
    const node = React.createElement(tag, { ...attrs, key: pathname + props.slug }, label)
    return align
      ? React.createElement(
          'span',
          {
            style: {
              display: 'block',
              textAlign: align,
              marginBottom: 'var(--ifm-leading, 1.25rem)',
            },
          },
          node,
        )
      : node
  }
}
export const BuyButton = component('BuyButton')
export const Checkout = component('Checkout')
export const DeadlineTimer = component('DeadlineTimer')
