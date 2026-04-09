# Fractional Design Partner — Interactive Showcase

## About the Project
This project is a premium, horizontally scrolling portfolio layout designed specifically for design agencies, fractional partners, or high-level freelancers. It presents a series of project cards in a clean, high-contrast environment. The layout focuses on a seamless user experience, allowing visitors to browse through case studies using either native touch/trackpad scrolling or custom UI navigation buttons, stopping exactly at the boundaries without awkward empty spaces.

## Technical Realization

The layout is built entirely with vanilla web technologies, prioritizing high performance and zero dependencies (no external libraries like Swiper.js or jQuery).

* **Architecture:** The codebase is split strictly into `index.html` (structure), `styles.css` (presentation), and `script.js` (logic) for clean maintainability.
* **Layout & Physics:** The core carousel relies on modern CSS Flexbox combined with `scroll-snap-type: x mandatory`. This delegates the scrolling physics and snapping behavior directly to the browser, ensuring a perfectly smooth, native feel across all devices.
* **Dynamic Navigation Logic:** Vanilla JavaScript powers the custom `<` and `>` buttons. The script dynamically calculates the exact width of the cards and the CSS gap between them to determine the precise scroll step.
* **Boundary Detection:** To ensure a premium feel, an event listener constantly monitors the container's scroll position (`scrollLeft`). It automatically dims and disables the navigation buttons when the user hits the absolute beginning or end of the track, preventing scrolling into empty space.
* **Responsive Design:** CSS media queries gracefully scale down the card dimensions and adjust the header alignment for mobile and tablet viewports.
