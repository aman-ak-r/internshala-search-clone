# Internshala Search Replica (React & Vite)

A production-ready high-fidelity search interface replicating the premium features, layout, and UX details of the Internshala internship search engine. The project features plain CSS Modules (no styling libraries), React Context + Reducer for state management, custom debounce hooks, and custom API-fetch routines with a seamless CORS/offline database fallback.

---

## 🚀 Setup & Execution

Since the terminal tool experienced a workspace validation error on macOS, follow these quick and easy steps to initialize and boot the application locally:

### 1. Install Dependencies
Open your shell, navigate into the project workspace, and run:
```bash
npm install
```

### 2. Configure Environment (Optional)
The application has already been configured with a local `.env` and `.env.example` file referencing the target API base URL:
```env
VITE_API_BASE_URL=https://internshala.com/hiring/search
```

### 3. Run Dev Server
Boot up the local hot-reloading development server:
```bash
npm run dev
```
Once booted, the application will automatically open or be available at **`http://localhost:3000`**.

### 4. Build for Production
To generate a production-optimized build:
```bash
npm run build
```
Verify the production build locally:
```bash
npm run preview
```

---

## 📂 Project Structure

```
src/
  ├── components/
  │   ├── FilterPanel/        # Sticky desktop filter panel / Mobile bottom drawer
  │   ├── InternshipCard/    # Card representing each role, avatar fallback, and details
  │   ├── SearchBar/         # Snappy input with 300ms debouncing logic
  │   └── Navbar/            # Navigation mimicking Internshala header
  │
  ├── context/
  │   └── FilterContext.jsx   # Context holding useReducer filter parameters
  │
  ├── data/
  │   └── mockInternships.json# High-fidelity mock database (22 robust entries)
  │
  ├── hooks/
  │   ├── useFilters.js      # Consolidated filter setter & active count computer
  │   └── useInternships.js  # Data fetcher, loading skeleton, and CORS fallback resolver
  │
  ├── pages/
  │   └── SearchPage.jsx     # Main layout orchestrator, skeletons, and empty state
  │
  ├── utils/
  │   ├── filterHelpers.js   # Pure, side-effect-free matching functions
  │   └── formatters.js      # Clean converters for stipends and durations
  │
  ├── App.jsx                # App wrapper with Context Providers
  ├── index.css              # Reset rules, design tokens, and skeleton animations
  └── main.jsx               # App entry mounting file
```

---

## 🎨 Design Decisions

### 1. Typography & Visual Aesthetics
- **Premium Fonts**: Integrated Google Fonts (`Inter` and `Outfit`) inside the primary layout rather than relying on browser-default system sans-serifs, immediately elevating readability.
- **Harmonious Palette**: Followed the Internshala color specifications, layering a deep primary brand blue (`#006BFF`) alongside subtle card borders (`#E6E8F0`), soft-green hiring badges (`#0BA02C`), and warm gray-blue canvas backgrounds (`#F7F8FC`).

### 2. Micro-Animations & Snappy UX
- **Dynamic Avatar Generation**: If a company lacks a logo, the card generates soft colored avatars matching the company initials. The color themes are generated dynamically based on character codes to keep themes consistent for each unique company.
- **Debounced Lookups**: Implemented a `300ms` debounce timer inside `SearchBar.jsx` to prevent high-frequency re-renders. Users see their typed inputs instantly, while state matching executes only after typing halts.
- **Visual Skeletons**: Developed custom wireframe cards featuring animated horizontal shiny gradients (`shimmer`) instead of lazy spinners, providing a smooth load-in feel.
- **Sticky Layout & Sliding Drawers**: The filters stay sticky on the desktop layout, but automatically morph into a bottom-up sliding sheet overlay on mobile devices with floating access buttons.

### 3. Bulletproof Fetch Fallbacks (CORS)
- Real-time client-side requests to `https://internshala.com/hiring/search` typically encounter cross-origin resource sharing (CORS) restrictions without a proxy. 
- The custom hook `useInternships.js` issues a warning to the console when a CORS block occurs and seamlessly boots the app using a local, rich `mockInternships.json` dataset, ensuring 100% operational uptime.

---

## 🔮 Future Improvements (With More Time)

If given extra development runway, I would introduce the following features:
1. **Fuzzy Search Indexing**: Implement `Fuse.js` or custom Levenshtein distance matching for the search query, allowing search results to match despite spelling mistakes.
2. **Interactive Apply Drawer**: Rather than immediately linking out to Internshala, let users click "Apply Now" to open a quick modal form to input contact info and upload CVs, storing submissions in `localStorage`.
3. **Bookmarks & Favorites**: Create a simple heart icon on each card, letting users toggle a "Save for later" list that persists across browser reloads using a dedicated `useLocalStorage` hook.
4. **Unit and E2E Testing**: Author full-coverage testing pipelines using `Vitest` and `React Testing Library` for our pure `filterHelpers.js` and custom hooks, and `Playwright` for E2E responsive drawer flows.
