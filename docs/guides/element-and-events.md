---
title: Use the flag element and events
section: how-to
order: 7
description: Register once and keep loading and accessibility explicit.
---

## Use the native API

```ts
import "@johnmorrisdotca/hata/element/define";
import { FLAG_ELEMENT_ATTRIBUTES } from "@johnmorrisdotca/hata/element";
console.log(FLAG_ELEMENT_ATTRIBUTES);
```

The side-effect entry registers `<hata-flag>` in a browser. Import it once before creating the element; use the unregistered element entry when a host controls registration. Attributes/properties include code, shape, size, width, fit, variant, label, lang, theme, border, shadow, rounded, gloss, wave and loading. Choose `lang` for its spoken name and a custom label where the context needs one.

## Optional looks

The element has four optional effects. Each is off by default. The typed framework components draw the flag as it is.

```html
<hata-flag code="CA" size="96" rounded gloss shadow></hata-flag>
<hata-flag code="JP" size="96" wave></hata-flag>
```

- `rounded` rounds the corners of the frame (8%, or `--hata-flag-corner`). A round frame is already round.
- `gloss` adds a soft highlight along the top of the frame.
- `shadow` adds a soft shadow outside the frame.
- `wave` sways the picture gently. Set the period with `--hata-flag-wave-time` and the perspective with `--hata-flag-depth`. The flag stays still when the reader asks for reduced motion. It pauses off screen and resumes when it comes back into view. The flag keeps its title and spoken name.

With `rounded` or `gloss`, the picture fits inside the frame with room around it. The whole picture stays visible in its original colours.

Each is also a property (`flag.wave = true`), as a framework sets it.

## Listen and clean up

`hata-load` and `hata-error` carry the native code/shape/reason details. Distinguish a missing flag from a module failure. Remove host listeners when removing the element. Eager loading is useful for a visible preview; lazy loading is appropriate for an off-screen embed. The original README's framework and iframe recipes remain available, including CSP-safe output and the documented builder choices.
