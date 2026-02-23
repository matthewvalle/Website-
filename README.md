# Wix Business/Portfolio Website — Services & About

This repository contains the content copy and Wix Velo custom code for a
Professional Services business website built on Wix.

## Files

| File | Purpose |
|------|---------|
| `content.md` | All copywriting for the Services and About sections, plus design notes |
| `services-about.js` | Wix Velo page code to dynamically populate both sections |

## Quick Start

### Step 1 — Add Content in the Wix Editor
Use `content.md` as your reference for:
- Headlines, subheadlines, and body copy
- Service card titles and descriptions
- Button labels and design recommendations

### Step 2 — Set Up Your Wix Page Elements
In the Wix Editor, add the following elements to your Services/About page and
assign each the exact ID shown below (click the element → Properties panel → ID):

**About Section:**
- `#aboutHeadline` — Text
- `#aboutSubheadline` — Text
- `#aboutBody` — Text
- `#aboutCTA` — Button

**Services Section:**
- `#servicesHeadline` — Text
- `#servicesSubheadline` — Text
- `#servicesRepeater` — Repeater (with 4 items)

**Inside each Repeater item:**
- `#serviceTitle` — Text
- `#serviceDescription` — Text
- `#serviceCTA` — Button

### Step 3 — Add the Velo Code
1. In the Wix Editor, enable **Dev Mode** (top bar → Dev Mode → Turn On Dev Mode)
2. Open the **Page Code** tab in the code panel
3. Paste the contents of `services-about.js` into the editor
4. Click **Save**, then **Publish**

### Step 4 — Customize
- Update the `ABOUT` and `SERVICES` objects in `services-about.js` with your
  real business name, descriptions, and page URLs
- Adjust styles in the Wix Editor to match your brand colors and fonts
- See the **Design Notes** section in `content.md` for recommended colors and
  typography

## Customization Tips
- To add or remove service cards, edit the `SERVICES.items` array in the JS file
- To change where CTA buttons link, update the `ctaPage` value per item
- If you want the About CTA to scroll to a section instead of navigating,
  replace `wixLocation.to(...)` with `$w("#sectionId").scrollTo()`
