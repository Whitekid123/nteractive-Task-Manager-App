# Minimalist Interactive Task Manager

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Dependencies](https://img.shields.io/badge/dependencies-none-brightgreen)

A feature-rich, responsive task management application built with pure HTML, CSS, and modern JavaScript. 

This project demonstrates a "back-to-basics" approach to state management and DOM manipulation, focusing on performance, semantic markup, and a "senior developer" aesthetic—prioritizing whitespace, typography, and subtle depth over flashy gradients.

## ✨ Key Features

* **Robust State Management:** Full CRUD capabilities persisted via `localStorage`. Data survives page reloads.
* **Smart Filtering & Search:** Real-time filtering (All/Active/Completed) combined with instant search functionality.
* **Inline Editing:** Double-click any task to edit content in place without modal interruptions.
* **Premium UI/UX:**
    * **Toast Notifications:** Non-intrusive, slide-up feedback for user actions.
    * **Micro-interactions:** Snappy CSS transitions (0.2s ease-out) and scale transforms.
    * **Design:** High-contrast solid colors, system-ui typography (Inter/Roboto), and layered shadows.
* **Zero Dependencies:** No frameworks, no build steps, just lightweight native code.

## 🛠️ Tech Stack

* **HTML5:** Semantic structure (`<header>`, `<main>`, accessibility attributes).
* **CSS3:** CSS Variables (`:root`), Flexbox layout, and hardware-accelerated animations.
* **JavaScript (ES6+):** Arrow functions, event delegation, and robust error handling boundaries.

## 🚀 Getting Started

Since this project uses no external libraries or build tools, installation is instant.

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/yourusername/minimalist-task-manager.git](https://github.com/yourusername/minimalist-task-manager.git)
    ```

2.  **Open the application**
    Simply open the `index.html` file in your preferred browser.

## 📂 Project Structure

```text
/
├── index.html      # Semantic markup and template structure
├── style.css       # Variable-based styling and animations
└── script.js       # Logic, state management, and DOM manipulation