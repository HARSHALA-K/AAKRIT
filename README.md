# Aarkit Cinematic Solutions

# Portfolio Page

This README provides an overview of the Portfolio Page (`Projects.tsx`), a React component that beautifully displays a grid of YouTube videos fetched dynamically from a Supabase database.

## Overview

The Portfolio component is designed with a premium, glassmorphism aesthetic. Features include:
- A responsive, responsive-first CSS grid layout ("Bento layout").
- In-place video playback directly from the grid cards.
- A "glass" card effect with glowing borders and smooth hover states.
- Dynamic data fetching from a Supabase backend to load project videos. 
- A fallback to dummy data if the database is inaccessible or empty.

## Files
- `Projects.tsx`: The main React component that encompasses the entire portfolio layout, styles, and logic.

## Technical Details

### Technologies Used
- **React**: Functional component using Hooks (`useState`, `useEffect`, `useMemo`).
- **Supabase**: Backend-as-a-service used to store and fetch the portfolio video links.
- **CSS / Embedded Styles**: The styles are injected locally via a `<style>` block to maintain total control over the CSS variables, media queries, and the intricate "glassmorphism" visual effects.
- **Tailwind CSS**: Used sparingly alongside the custom CSS block for basic container layouts and typography utilities.

### Data Model
The database table `portfolio` in Supabase stores the video links. The component expects rows matching the `Video` interface:
```typescript
interface Video {
  id: number;
  youtube_url?: string;
  link?: string;
  url?: string;
  video_link?: string;
  video_url?: string;
  Title?: string;
}
```

The component automatically parses standard YouTube links to extract the video ID and embed the player cleanly (`rel=0&modestbranding=1&playsinline=1`).

### User Interface & Styling
- **Glassmorphism Theme**: Achieved through strict custom CSS inside `portfolioStyles`. It uses `backdrop-filter: blur(8px) saturate(1.2)`, overlaid gradients, and intricate box shadows.
- **Responsive Layouts**: Contains detailed media queries ensuring the grid adapts gracefully from ultra-wide 4K monitors down to mobile screens.
- **Fixed Slots**: By default, the layout ensures a consistent aesthetic by rendering a minimum of 6 grid slots (`PORTFOLIO_SLOTS = 6`). If fewer videos exist, decorative empty slots are displayed to preserve the Bento look.

## Maintenance

### Updating Videos
Because the component connects directly to Supabase (`order('id', { ascending: false })`), any newly inserted videos in the database will automatically appear at the top of the grid upon a page refresh.

### `SeamlessBackground.tsx`
Creates the infinite scrolling background effect using SVGs and Framer Motion.

## License

[MIT](LICENSE)
