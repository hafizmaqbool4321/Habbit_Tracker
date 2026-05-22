1. How to run the project

To run the project locally:

npm install
npm run dev

Then open:

http://localhost:5173

If deployed, use the live URL provided in README.

2. Stack & Design Choices

I used React with Vite because it provides fast development, component-based structure, and efficient state management for dynamic UI like a habit tracker.

Design decisions:
I used a weekly grid layout instead of a simple list because it allows users to visually compare habits across days, making tracking more intuitive.
I highlighted the current day column so users always know where they are in the week without extra navigation effort.
3. Responsive & Accessibility

On mobile (360px), the table becomes horizontally scrollable so users can still access all days without breaking layout. On larger screens (1440px), the full grid is visible.

Accessibility considerations:

Clickable cells have visual feedback (color change)
Simple text-based structure improves screen reader readability

One improvement I did NOT fully implement:

Full keyboard navigation between cells (due to time constraints), but it would be added using arrow-key handlers for better accessibility.
4. AI Usage

I used AI (ChatGPT) to:

Help design the weekly grid structure
Generate React state logic for toggling days
Assist in localStorage implementation
Modification example:

The AI initially suggested a fixed day array (Mon–Sun strings), but I modified it into a dynamic date-based system using JavaScript Date objects so that week navigation (prev/next) works correctly with real calendar dates.

5. Honest Gap

One part that is not fully polished is the UI/UX styling.
Currently the interface is functional but basic.

If I had more time, I would:

Replace table layout with modern card-based grid
Add animations for toggles
Improve mobile responsiveness with flex/grid system
Add better visual feedback for streaks and completion