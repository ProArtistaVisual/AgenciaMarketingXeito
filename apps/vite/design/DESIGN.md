---
colors:
  primitives:
    expressive:
      primary:
        "100": 201.4 66.7% 91.8%
        "300": 202.6 70.3% 69.6%
        "500": 202.2 54.7% 58.4%
        "700": 203.7 52.7% 48%
        "900": 204.8 58.1% 25.3%
      secondary:
        "100": 37.1 54.8% 87.8%
        "300": 35.3 46.4% 56.9%
        "500": 32.7 37.9% 45.5%
        "700": 31.9 35.6% 35.3%
        "900": 30 31.4% 13.7%
      tertiary:
        "100": 99.5 100% 92.5%
        "300": 87.3 100% 63.3%
        "500": 110.6 100% 53.9%
        "700": 111.5 89.4% 37.1%
        "900": 111.7 87.8% 16.1%
    neutral:
      ink:
        "100": 42.9 17.5% 84.3%
        "300": 36 14.9% 19.8%
        "500": 35 16.7% 14.1%
        "700": 30 15.8% 7.5%
        "900": 36 26.3% 3.7%
      neutral:
        "100": 42.9 18.9% 92.7%
        "300": 40 10.2% 65.5%
        "500": 40 7.1% 50.6%
        "700": 36 18.5% 10.6%
        "900": 36 26.3% 3.7%
    status:
      danger:
        "100": 6 88.2% 93.3%
        "300": 6.5 83.5% 76.3%
        "500": 5.5 83.6% 61.8%
        "700": 4.6 62.8% 44.3%
        "900": 4.9 67.3% 21.6%
      success:
        "100": 99.5 100% 92.5%
        "300": 103.9 86% 72%
        "500": 108.5 67.7% 50.2%
        "700": 109 75% 31.4%
        "900": 109.1 77.5% 13.9%
      warning:
        "100": 38.8 81% 91.8%
        "300": 36.9 78.5% 70.8%
        "500": 36.4 70.8% 58.4%
        "700": 35.6 61.5% 40.8%
        "900": 35.2 64.4% 17.6%
  semantic:
    accent: "{color.expressive.tertiary.500}"
    accent-foreground: "{color.neutral.ink.900}"
    background: "{color.neutral.ink.900}"
    border: "{color.neutral.ink.300}"
    card: "{color.neutral.ink.700}"
    card-foreground: "{color.neutral.neutral.100}"
    destructive: "{color.status.danger.500}"
    destructive-foreground: "{color.neutral.ink.900}"
    foreground: "{color.neutral.neutral.100}"
    input: "{color.neutral.ink.300}"
    muted: "{color.neutral.neutral.700}"
    muted-foreground: "{color.neutral.neutral.300}"
    popover: "{color.neutral.ink.700}"
    popover-foreground: "{color.neutral.neutral.100}"
    primary: "{color.expressive.primary.500}"
    primary-foreground: "{color.neutral.ink.900}"
    ring: "{color.expressive.tertiary.500}"
    secondary: "{color.neutral.ink.500}"
    secondary-foreground: "{color.neutral.neutral.100}"
    success: "{color.status.success.500}"
    success-foreground: "{color.neutral.ink.900}"
    warning: "{color.status.warning.500}"
    warning-foreground: "{color.neutral.ink.900}"
components:
  button:
    secondary:
      outlineColor: border
      outlineWidth: 1px
      style: outline
    shadow: md
  menu:
    shadow: lg
description: "Dark, cinematic agency system for Xeito: warm ink-black canvas,
  sky-blue primary, neon-green accent and earthy bronze secondary, with heavy
  Playfair Display italics against light DM Sans body copy — built for parallax
  layers and glowing motion, with fluid clamp() typography for display, heading
  and body."
font:
  dm-sans:
    cssFamilyName: DM Sans
    fallback: sans-serif
    source: google
    sourceFamilyId: DM Sans
  playfair-display:
    cssFamilyName: Playfair Display
    fallback: serif
    source: google
    sourceFamilyId: Playfair Display
id: fbb621ff-e67c-4235-a9bb-70f7169f75ce
radii:
  full: 9999px
  lg: 4px
  md: 3px
  none: 0px
  sm: 2px
  xl: 8px
spacing:
  2xl: 4.5rem
  3xl: 9rem
  lg: 1.5rem
  md: 1rem
  sm: 0.5rem
  xl: 2.5rem
  xs: 0.25rem
type:
  scale:
    body:
      fontKey: dm-sans
      fontSize: clamp(0.9375rem, 0.915rem + 0.094vw, 1rem)
      fontStyle: normal
      letterSpacing: normal
      lineHeight: "1.8"
    caption:
      fontKey: dm-sans
      fontSize: 0.6875rem
      fontStyle: normal
      letterSpacing: 0.1em
      lineHeight: "1.5"
    display:
      fontKey: playfair-display
      fontSize: clamp(3rem, 2.12rem + 3.75vw, 5.5rem)
      fontStyle: normal
      letterSpacing: -0.03em
      lineHeight: "0.98"
    heading:
      fontKey: playfair-display
      fontSize: clamp(2rem, 1.65rem + 1.5vw, 3rem)
      fontStyle: normal
      letterSpacing: -0.028em
      lineHeight: "1.06"
    label:
      fontKey: dm-sans
      fontSize: 0.75rem
      fontStyle: normal
      letterSpacing: 0.18em
      lineHeight: "1.4"
  weights:
    body: 300
    caption: 400
    display: 900
    heading: 900
    label: 500
version: 1
---

Dark, cinematic agency system for Xeito: warm ink-black canvas, sky-blue primary, neon-green accent and earthy bronze secondary, with heavy Playfair Display italics against light DM Sans body copy — built for parallax layers and glowing motion, with fluid clamp() typography for display, heading and body.