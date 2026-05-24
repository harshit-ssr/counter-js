# 🔢 Counter

A minimal counter app with Increase, Decrease, and Reset buttons.

## What It Does

Displays a number on screen with three buttons — **Decrease**, **Reset**, and **Increase**. Click to increment, decrement, or reset the counter back to zero.

## What I Learned

- **DOM Manipulation Basics** — Using `document.getElementById()` to grab elements and update their content.
- **`.onclick` Event Handlers** — Assigning anonymous functions to button click events directly in JavaScript.
- **Global State with Variables** — Maintaining a `count` variable that persists across button clicks and updates the display.
- **`.textContent`** — Using `textContent` (not `innerHTML`) to safely update displayed text.

## What I Did Differently

- **Three-button layout** — Instead of just increment/decrement, I added a Reset button in the middle to quickly go back to zero, making it feel like a complete widget.
- **Clean button grouping** — Wrapped all buttons in a `buttonContainer` div for organized layout and styling.

> This was one of my very first JavaScript projects — simple but foundational. Every bigger project I built after this used the same DOM manipulation patterns I learned here.

## Tech Stack

- HTML
- CSS
- JavaScript (DOM basics, `.onclick`, Variables)

## How to Run

Just open `index.html` in any browser.
