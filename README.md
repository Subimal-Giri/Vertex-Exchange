# Vertex Exchange

**Vertex Exchange** is a lightweight currency-conversion web application that lets users enter an amount, select a source currency, select a destination currency, and calculate the converted value using live exchange-rate data.

The project focuses on a clean, professional interface with a dark finance-inspired visual style, responsive layout, currency flags, smooth interactions, instant currency swapping, and reusable React components.

## Features

- Convert between currencies using live, always-up-to-date exchange rates
- One-click **swap** button to instantly flip "From" and "To" currencies (and amounts)
- Automatic country flag display for the selected currency, with a graceful fallback if a flag fails to load
- Polished dark, Modern glassmorphism-inspired design
- Built with Vite for a fast dev server and optimized production builds
- Clean component architecture with a reusable `InputBox` component and a custom `useCurrencyInfo` hook
- Responsive mobile-friendly interface

## Tech Stack

- **React.js** – UI library
- **Vite** – build tool and dev server
- **Tailwind CSS** – utility-first styling
- **Currency API** – live exchange rate data
- **FlagsAPI** – country flag images

## Project Structure

```text
vertex-exchange/
│
├── src/
│   ├── assets/
│   │   └── favicon.ico
│   │
│   ├── components/
│   │   ├── InputBox.jsx
│   │   └── index.js
│   │
│   ├── hooks/
│   │   └── useCurrencyInfo.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── bun.lock
```

## How It Works

1. `useCurrencyInfo(from)` fetches the current exchange rates for the selected base currency from the [Currency API](https://github.com/fawazahmed0/exchange-api) whenever the "From" currency changes.
2. The returned rate object's keys populate the currency dropdowns in both `InputBox` components — no hardcoded currency list.
3. Entering an amount and submitting the form calculates `amount × rate` for the target currency and displays the result.
4. The **swap** button flips the "From"/"To" currencies and amounts in a single click.
5. Each `InputBox` derives a likely country code from the currency code (e.g. `usd` → `US`, `eur` → `EU`) to load a matching flag from FlagsAPI, falling back gracefully if the flag image fails to load.

## Known Limitations

- Flags are derived from the currency code and aren't accurate for every currency not tied to a single country (beyond the explicit `EUR` → `EU` handling already in place).

## License

This project is licensed under the [MIT License](LICENSE).