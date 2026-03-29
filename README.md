Map Cards App
A React application that displays location-based cards with filtering & search.

live demo at: https://cards-one-hazel.vercel.app/

React (Vite)
Redux (state management)
Reselect (memoized selectors)
Material UI (UI components)
React Testing Library + Vitest (testing)
Lodash (utility functions like debounce, uniqBy)

setup:

- npm install
- npm run dev

Run tests:

- npm run test

Architecture Overview

- organized by feature rather than file type
  - keep related logic together
  - easier to keep organized as app grows
  - unit tests separated but still same folder structure
- control any state changes in redux for one source of truth
- utilized createSelector in selectors.js to limit re-renders & only run when inputs change
- used localStoreage to store filter / search state & persist on refresh

Considerations as app grows:

- utilize lodash/debounce to further limit unneccessary re-rendering
