# Images Directory

Place your image files in this directory.

## Recommended Structure

```
images/
├── logo.svg              # Site logo
├── favicon.png           # Browser favicon
├── hero-illustration.svg # Hero section image
├── content-image.svg     # Content illustrations
├── icons/               # Icon assets
│   ├── fast.svg
│   ├── secure.svg
│   └── deploy.svg
└── photos/              # Photography and pictures
    └── example.jpg
```

## Image Optimization Best Practices

### 1. File Formats

- **SVG**: For logos, icons, and illustrations (scalable, small file size)
- **PNG**: For images requiring transparency
- **JPEG/JPG**: For photographs (better compression)
- **WebP**: Modern format with excellent compression (use with fallback)

### 2. Optimization Tools

Before adding images to the repository, optimize them:

- **Online**: [TinyPNG](https://tinypng.com/), [Squoosh](https://squoosh.app/)
- **CLI**: `imagemin`, `sharp`, `svgo`
- **Build process**: Integrate optimization in your build pipeline

### 3. Responsive Images

Use responsive images for different screen sizes:

```html
<picture>
  <source srcset="image-large.webp" media="(min-width: 1024px)" type="image/webp">
  <source srcset="image-medium.webp" media="(min-width: 768px)" type="image/webp">
  <img src="image-small.jpg" alt="Description" loading="lazy">
</picture>
```

### 4. Lazy Loading

Add `loading="lazy"` attribute to images below the fold:

```html
<img src="/images/photo.jpg" alt="Description" loading="lazy">
```

### 5. File Naming

- Use lowercase
- Use hyphens for spaces
- Be descriptive
- Include dimensions if needed

Examples:
- `hero-background-1920x1080.jpg`
- `product-thumbnail-400x300.jpg`
- `icon-check-mark.svg`

### 6. Size Guidelines

- **Hero images**: Max 200KB (compressed)
- **Content images**: Max 100KB each
- **Icons**: Max 5KB (prefer SVG)
- **Thumbnails**: Max 50KB

### 7. Alt Text

Always provide meaningful alt text for accessibility:

```html
<img src="/images/team-meeting.jpg" alt="Team members collaborating in a meeting room">
```

## Placeholder Images

For development, you can use placeholder services:

- [Unsplash Source](https://source.unsplash.com/)
- [Lorem Picsum](https://picsum.photos/)
- [PlaceIMG](https://placeimg.com/)

Example:
```html
<img src="https://source.unsplash.com/800x600/?technology" alt="Placeholder">
```

## Copyright and Licensing

Ensure all images:
- Are properly licensed for your use
- Have appropriate attribution if required
- Don't violate copyright laws

## Free Image Resources

- [Unsplash](https://unsplash.com/) - Free high-quality photos
- [Pexels](https://www.pexels.com/) - Free stock photos
- [Pixabay](https://pixabay.com/) - Free images and videos
- [unDraw](https://undraw.co/) - Free illustrations
- [Heroicons](https://heroicons.com/) - Free SVG icons
- [Font Awesome](https://fontawesome.com/) - Icon library
