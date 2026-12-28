# sharingan-spinners

> A collection of beautiful, accurate Sharingan and Mangekyou loading spinners for React.

[![Live Storybook](https://img.shields.io/badge/Storybook-Live%20Demo-FF4785?logo=storybook&logoColor=white)](https://sharingan-spinners.vercel.app)
[![npm version](https://img.shields.io/npm/v/sharingan-spinners.svg)](https://www.npmjs.com/package/sharingan-spinners)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

A fully tree-shakeable React library that provides 26 canonical Uchiha eye designs as highly optimized SVG loading spinners. Features customizable sizes, colors, dynamic gradients, and respects `prefers-reduced-motion` accessibility standards.

## Installation

```bash
npm install sharingan-spinners
```

## Quick Start

```tsx
import { SharinganSpinner } from 'sharingan-spinners';

function App() {
  return (
    <div>
      {/* Renders a default 3-Tomoe Sharingan */}
      <SharinganSpinner />
      
      {/* Renders Itachi's Mangekyou */}
      <SharinganSpinner variant="mangekyou-itachi" size="lg" />
    </div>
  );
}
```

## API Reference

### `SharinganSpinnerProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `SharinganVariant` | `'sharingan-3'` | Which eye design to render. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number` | `'md'` (32px) | Size preset token or raw pixel value. |
| `speed` | `number` | `1` | Animation speed multiplier (2 = twice as fast). |
| `color` | `string` | `undefined` | Overrides the primary iris color. Auto-generates a 3-stop gradient from this hex value. |
| `patternColor` | `string` | `'#0c0a09'` | Overrides the blade/tomoe color. |
| `animated` | `boolean` | `true` | Whether the spinner rotates. Set `false` for static rendering. |
| `className` | `string` | `''` | CSS class for the outer wrapper. |
| `style` | `React.CSSProperties` | `{}` | Inline styles for the outer wrapper. |
| `ariaLabel` | `string` | `'Loading'` | ARIA label for screen readers. |

## Variant Catalogue

| Variant ID | Description |
|------------|-------------|
| `sharingan-1`, `sharingan-2`, `sharingan-3` | Base Sharingan (1, 2, or 3 Tomoe) |
| `mangekyou-itachi` | Itachi Uchiha's Mangekyou |
| `mangekyou-sasuke` | Sasuke Uchiha's Mangekyou |
| `mangekyou-obito` | Obito/Kakashi's Mangekyou (Kamui) |
| `mangekyou-madara` | Madara Uchiha's Mangekyou |
| `mangekyou-shisui` | Shisui Uchiha's Mangekyou |
| `mangekyou-izuna` | Izuna Uchiha's Mangekyou |
| `mangekyou-fugaku` | Fugaku Uchiha's Mangekyou |
| `mangekyou-indra` | Indra Otsutsuki's Mangekyou |
| `mangekyou-naori` | Naori Uchiha's Mangekyou |
| `mangekyou-naka` | Naka Uchiha's Mangekyou |
| `mangekyou-rai` | Rai Uchiha's Mangekyou |
| `mangekyou-shin` | Shin Uchiha's Mangekyou |
| `mangekyou-baru` | Baru Uchiha's Mangekyou |
| `mangekyou-sarada` | Sarada Uchiha's Mangekyou |
| `mangekyou-hikari` | Hikari Uchiha's Mangekyou |
| `mangekyou-madara-eternal` | Madara's Eternal Mangekyou |
| `mangekyou-sasuke-eternal` | Sasuke's Eternal Mangekyou |
| `rinnegan` | Rinnegan (Pulse animation, no spin) |
| `evolve-1-to-2` | Animated transition: 1 to 2 Tomoe |
| `evolve-2-to-3` | Animated transition: 2 to 3 Tomoe |
| `evolve-3-to-itachi` | Animated transition: 3 Tomoe to Itachi |
| `evolve-2-to-obito` | Animated transition: 2 Tomoe to Obito |

## Sizing

You can pass a specific number of pixels, or one of the predefined size tokens:

| Token | Pixels | Use Case |
|-------|--------|----------|
| `xs` | 16px | Inline text, small buttons |
| `sm` | 24px | Standard buttons, list items |
| `md` | 32px | Default spinner size |
| `lg` | 48px | Page-level loading |
| `xl` | 64px | Full-screen overlays |

## Theming & Colors

The library ships with the canonical Uchiha Sharingan red (`#d91212`) and Rinnegan purple. You can override this using the `color` and `patternColor` props.

```tsx
// Generate a blue Byakugan-style or Tenseigan-style eye
<SharinganSpinner 
  variant="mangekyou-itachi" 
  color="#3b82f6" // Automatically generates a [light blue -> blue -> dark blue] gradient
/>

// Override both iris and blade colors
<SharinganSpinner 
  variant="mangekyou-sasuke" 
  color="#10b981"         // Emerald iris
  patternColor="#064e3b"  // Dark green blades
/>
```

## Accessibility

`sharingan-spinners` is built with a11y in mind:
1. **Screen Readers**: Automatically uses `role="status"` and `aria-live="polite"`. Customizable via `ariaLabel`.
2. **Reduced Motion**: Automatically detects the user's OS-level `prefers-reduced-motion` setting. If the user has requested reduced motion, the spinning animation is safely bypassed and a static eye is rendered instead.

## Tree-Shaking (Advanced)

If you are only using 1 or 2 specific variants in your app, importing the main `SharinganSpinner` component will still bundle all 26 SVG paths. To minimize your bundle size, you can import individual variants directly:

```tsx
// This ONLY bundles Itachi's SVG paths
import { ItachiSpinner } from 'sharingan-spinners';

function App() {
  // Use it exactly like the main component
  return <ItachiSpinner size="md" color="#ff0000" />;
}
```

## License

MIT © [Vaibhav Dasharathe](https://github.com/Infinity8sailor)
