# Survey Support Checklist

## Desktop
### Header

* [ ] Enlarge survey support icon logo
* [ ] Visually hide "Survey Support Ink" text (keep as `<h1>` for SEO if needed)
* [ ] Ensure survey support text is `<h1>` or remove if unnecessary
* [ ] Adjust yellow bar in navigation:

  * [ ] Match height to text
  * [ ] Lower placement slightly
* [ ] Set header max-width to `1280px` or `1260px` using Tailwind’s `container` class
* [ ] Darken glass effect background (make it more black instead of gray)
* [ ] Remove "Clients" from header navigation
* [ ] Add "Contact Us" link/button (repurpose phone number button if needed)
* [ ] Fix cut-off issue on "Surveying Services" text (adjust line-height)
* [ ] Move "Surveying Services" text up (avoid overlapping truck image)
* [ ] Adjust truck image (use `background-size` if needed)

### Stats Section

* [ ] Increase stat sizes
* [ ] Ensure buttons below stats are bigger and have consistent width
* [ ] Customize scrollbar:

  * [ ] Set color to black
  * [ ] Apply transparency effect

### About Section

* [ ] Add tagline below section title
* [ ] Implement alternating layout (text left/image right, then reverse)
* [ ] Add more images
* [ ] Use SVG divider (top and bottom) for flow
* [ ] Change gray bar under section titles:

  * [ ] Make it black with transparency

### Our Services Section

* [ ] Update tagline text color (use transparent black instead of gray)
* [ ] Update service titles using correct data
* [ ] Remove unnecessary diamonds, circles, and odd shapes
* [ ] Fix layout:

  * [ ] Remove grid from client section
  * [ ] Remove borders around each client logo

### Our Team Section

* [ ] Set section background to white or gray (decide between both)
* [ ] Remove white background from team images
* [ ] Add padding around images
* [ ] Enhance team image quality (use AI tools if needed)

### Contact Section

* [ ] Set background color to white

### Footer

* [ ] Change footer background to a brighter blue
* [ ] Add links if necessary (not critical)
* [ ] Add social media links/icons

## Mobile Edits Checklist

### Hero Section

* [ ] Move hero text up
* [ ] Increase stat sizes
* [ ] Ensure stats display in a single row (no wrapping)
* [ ] Add stat animation component
* [ ] Add scroll padding/margin so links scroll to correct positions
* [ ] Fix hero image:

  * [ ] Apply proper radial gradient

### Menu/Header

* [ ] Fix menu background wrap issue when scrolling
* [ ] Add padding around menu content (avoid squeezed appearance)
* [ ] Add phone icon in the header for quick call action
* [ ] Update home link:

  * [ ] Use `#home` anchor link
  * [ ] Update corresponding IDs

### Typography & Layout

* [ ] Improve text readability:

  * [ ] Use Tailwind Typography plugin
* [ ] Adjust images:

  * [ ] Consider using a mask
* [ ] Add padding in Our Team section
* [ ] Create a smart container class for both desktop and mobile layouts

---

# Development Tasks

* [ ] Clean up Sy’s existing code
* [ ] Create Google Form submission component (replace Google Sheets API solution)
* [ ] Implement scroll margin for anchor links
* [ ] Review and clean up unnecessary code artifacts