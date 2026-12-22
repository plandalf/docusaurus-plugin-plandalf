# Plandalf for Docusaurus

Add a Buy button, display a Checkout on the page or show a Deadline timer in Docusaurus. Sellers need a [Plandalf account](https://plandalf.com). Free for your first $2k in sales.

The browser loads Plandalf’s script at `https://<host>/js/plandalf-sdk.js` asynchronously once on pages with an element. Set `loadOnEveryPage` to true to load it on every page. The default is false. The SDK can request blocks.js and Checkout or timer data from Plandalf. The build makes no Plandalf requests and needs no API key.

## Install

Use Docusaurus 3.0 or later. Download `docusaurus-plugin-plandalf-1.0.0.tgz` from [v1.0.0](https://github.com/plandalf/docusaurus-plugin-plandalf/releases/tag/v1.0.0). Remove any separate Plandalf script tag.

Run `npm install ./docusaurus-plugin-plandalf-1.0.0.tgz`. Add the plugin to docusaurus.config.js. Append the Markdown helper to the classic preset options for each section where you use the components. It keeps block elements out of paragraphs and supplies the source filename for errors.

```js
const markdown = {
  beforeDefaultRemarkPlugins: [require('docusaurus-plugin-plandalf/remark')]
}
// Inside the site configuration
plugins: [['docusaurus-plugin-plandalf', {
  host: 'your-shop.plandalf.dev',
  mode: 'test',
  loadOnEveryPage: false
}]],
presets: [['classic', { pages: markdown, docs: markdown, blog: markdown }]],
```

Import the components at the top of each MDX page. The first component on a page loads the SDK once Docusaurus is ready, so the script isn't in the built HTML. The SDK watches for new buttons and stays loaded after you leave the page.

## Use

Replace the sample slugs with your own.

```mdx
import { BuyButton, Checkout, DeadlineTimer } from 'docusaurus-plugin-plandalf/components.mjs'

<BuyButton slug="course" label="Buy the course" frame="modal" timer="spring" />

<Checkout slug="course" />

<DeadlineTimer slug="spring" frame="inline" />
```

- The Buy button opens a Checkout. Set label (default Buy now), frame (modal, slideout, bottom or fullscreen), size (compact, standard, wide or fullscreen), align (left, centre or right) and timer (the Deadline timer slug to apply). Change `className` to match your theme. The default is `button button--primary`.
- Inline Checkout displays the form in the page. For either Checkout use a slug or paste a full Checkout link. Only the final path segment is used. Override mode with live or test on either element.
- Deadline timer shows a countdown. Use the timer slug and choose inline, bar or banner. **Deadline timers need your shop’s own host.** Replace your-shop.plandalf.dev with the hostname from the Checkout share script. The default is admin.plandalf.dev. Use a subdomain of plandalf.dev without a scheme, path or port.

## Test and go live

The default mode is live. For test mode, add your site's address in Plandalf under Settings > Advanced > Test domains and connect a Stripe test account; without both the checkout is live even when you choose Test.

Set mode to test and rebuild. Check for the yellow Test mode strip before a test purchase. For launch, set mode to live, remove test overrides, rebuild and check the price as a signed-out buyer. See the [content security policy list](https://plandalf.com/docs/help/troubleshooting#csp).

## Removal and development

Remove the components, imports, Markdown helper and plugin entry, then run `npm uninstall docusaurus-plugin-plandalf`. Rebuild before deploying.

Run `npm install`, `npm test` and `npm run lint`. [MIT licence](LICENSE).
