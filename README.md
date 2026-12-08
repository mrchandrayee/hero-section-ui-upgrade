# Hero Section UI Upgrade

Complete responsive reconstruction of the supplied 14.2-second video.

## Video content recreated

### Basic Hero Section
- LensCraft navigation with Home, About, Gallery, Services and Contact.
- Sunset-inspired landscape hero background.
- Centered translucent content card.
- Eyebrow: “CAPTURING LIFE'S BEST MOMENTS”.
- Heading: “Photography for a Better Tomorrow”.
- Supporting photography description.
- “View Gallery” CTA.

### Premium Hero Section
- Dark LensCraft navigation with Home, About, Gallery, Services, Blog, Contact, search and Book a Shoot.
- Editorial serif headline with teal italic accent.
- Photography camera/landscape visual with orbit lines and glowing nodes.
- View Gallery and Watch Reel actions.
- 500+ Happy Clients, 1.2k+ Photos Captured, 5+ Years Experience.
- Thumbnail scene selector, scroll cue and side index.
- HTML, CSS and JavaScript preview panels.

## Interactions
- Camera image moves subtly with pointer movement (parallax).
- Pointer leave resets camera position.
- Thumbnail buttons select different camera crop positions and show a status toast.
- Watch Reel and Search controls show demo feedback.
- Responsive navigation menu controls for narrow screens.
- Reduced-motion preference is respected.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
hero-section-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── assets/
│   └── camera-hero.jpg
└── README.md
```

## Source fidelity
The video displays small HTML/CSS/JavaScript panels. The visible JavaScript demonstrates pointer-based camera parallax with normalized mouse coordinates and a translate transform; the CSS shows a premium visual/camera positioning and thumbnail hover styling. The project implements those visible concepts. Not every line in the original source panels is legible, so this is a complete working reconstruction, not a byte-for-byte extraction. The hero image is cropped from the supplied video; Watch Reel, Search and navigation links are demo interactions rather than connected production services.
