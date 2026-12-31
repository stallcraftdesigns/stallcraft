# 002: Rendered 3D scenes for page headers

**Context.** The first drawings were all flat isometric SVG, so the pages looked alike. The owner asked for GIF-style 3D motion and a richer background.

**Decision.** Each page opens on its own 3D scene, modelled in Blender from Python scripts (`assets/3d`) and shipped as short looping video in `public/loops`.
The page backgrounds are 3D relief renders of the logo's sweep (`public/brand/relief-*.webp`).

| Scene | Used on |
| --- | --- |
| `turntable` | Home, the McCormick and Bajoria Foods stall |
| `doors` | End of every page, plays once |
| `fan` | Services |
| `ring` | One service |
| `tiles` | Portfolio |
| `case` | About |
| `badges` | Testimonials |
| `paper` | Contact |
| `empty` | Page not found |

**Options considered.**
- Real GIF files: many times larger than video at the same quality, limited to 256 colours, and they cannot be paused.
- Live Three.js on every page: more JavaScript and battery use, and the lighting is weaker.

**Trade-offs.** Changing a scene means rendering it again (minutes on a normal computer). The videos are fixed, so a visitor's own name appears only in the live scenes: the hall, the scroll-built stall and the planner.

**Accessibility.** A still image shows first and stays for people who prefer reduced motion or save data. Every loop has a pause button.

**Client names.** Until a visitor types a name, the drawings show McCormick, whose stall is in the photo on the home page. Other client names are not used because we have no confirmed source for them in the code.

**Colour.** An earlier version used black bands and night lighting. The owner found them heavy, so large areas are now white, light grey or orange, and ink is kept for text and thin lines.
