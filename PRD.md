# Product Requirements Document (PRD)

| Field | Value |
|-------|-------|
| **Project Name** | Pocket Barista |
| **Platform** | Mobile (Android & iOS) |
| **Tech Stack** | React Native CLI, JavaScript |
| **Version** | 1.0 (MVP) |
| **Status** | Draft |

---

## 1. Project Overview

Pocket Barista is a static, offline-first mobile application designed to be the ultimate companion for home coffee brewers. It provides a curated library of coffee recipes, brewing methods, and an integrated timer to ensure the perfect cup every time.

### Key Value Proposition

- **Offline Access:** No internet required; all recipes are bundled with the app.
- **Speed:** Instant loading due to zero API latency.
- **Utility:** Built-in tools (timers) specifically calibrated for each recipe.

---

## 2. Target Audience

- Home coffee enthusiasts (beginners to intermediate).
- Users looking for a clean, distraction-free cooking/brewing guide.
- Developers looking for a reference React Native architecture.

---

## 3. Functional Requirements (MVP)

### 3.1. Home Screen (The Menu)

- **Recipe Feed:** Display a scrollable list (`FlatList`) of available coffee recipes.
- **Cards:** Each item displays a high-quality image, title, difficulty level, and total time.
- **Categorization/Chips:** Horizontal scrollable chips to filter by category:
  - All, Hot, Iced, Espresso, Filter.

### 3.2. Recipe Detail Screen

- **Hero Image:** Large header image of the drink.
- **Meta Data:** Prep time, brew time, difficulty, and yield size.
- **Ingredients List:** Static list of required items (e.g., "18g Coffee", "300ml Water").
- **Step-by-Step Guide:** Numbered instructions for brewing.
- **Interactive Timer:**
  - A "Start Brew Timer" button overlay or embedded within the steps.
  - Simple countdown functionality based on the specific recipe's requirements.

### 3.3. Search Functionality

A search bar at the top of the Home Screen to filter the recipe list by title (e.g., "Latte").

### 3.4. Favorites (Local Persistence)

- Users can "heart" a recipe.
- Data persists using `AsyncStorage` (only dynamic aspect of the app).
- A "Favorites" tab or filter to show only saved recipes.

---

## 4. Technical Specifications

### 4.1. Architecture

| Component | Technology |
|-----------|------------|
| **Framework** | React Native CLI (Latest Version) |
| **Language** | JavaScript (ES6+) |
| **Navigation** | React Navigation v6 (Stack Navigator) |

**State Management:**
- `Context API` for managing global settings (Theme/Favorites).
- `useState` for local component state (Search query, Timer).

### 4.2. File Structure

```
src/
├── assets/          # Static images/fonts
├── components/      # Reusable UI (RecipeCard, BrewTimer, Chip)
├── config/          # Colors, Fonts, Constants
├── data/            # recipes.js (The static database)
├── navigation/      # Stack definitions
└── screens/         # Home, Details, Favorites
```

### 4.3. Data Schema (Static JSON)

Since there is no backend, data will be stored in `src/data/recipes.js`.

**Object Structure:**

```javascript
{
  id: "string (uuid)",
  title: "string",
  shortDescription: "string",
  type: "enum ('Hot' | 'Cold')",
  category: "string ('Espresso' | 'Pour Over' | 'Immersion')",
  difficulty: "string ('Easy' | 'Medium' | 'Hard')",
  duration: "number (minutes)",
  image: "require path",
  ingredients: [
    { name: "string", quantity: "string" }
  ],
  steps: [
    { step: 1, instruction: "string", timerSeconds: number (optional) }
  ]
}
```

### 4.4. Dependencies

| Package | Purpose |
|---------|---------|
| `react` | Core |
| `react-native` | Core |
| `@react-navigation/native` | Navigation container |
| `@react-navigation/stack` | Screen transitions |
| `react-native-safe-area-context` | Handling notches/dynamic islands |
| `react-native-screens` | Native navigation primitives |
| `@react-native-async-storage/async-storage` | For persisting "Favorites" |
| `react-native-vector-icons` | For UI icons (Ionicons or MaterialIcons) |

---

## 5. UI/UX Design Guidelines

### Color Palette

| Name | Color | Hex Code |
|------|-------|----------|
| **Primary** | Deep Coffee Brown | `#4E342E` |
| **Secondary** | Cream/Beige | `#F5F5DC` |
| **Accent** | Burnt Orange | `#D84315` |

> **Note:** Accent color is used for the Timer and Call-to-Action buttons.

### Typography

- **Headings:** Serif font (e.g., Playfair Display - if custom fonts added) or System Serif.
- **Body:** Sans-serif (System Default) for readability.

### Interactions

- Smooth transitions between list and details.
- Haptic feedback (vibration) when the timer completes.

---

## 6. Development Roadmap

| Phase | Task | Description |
|-------|------|-------------|
| **Phase 1** | Setup | Initialize RN CLI project and configure Navigation |
| **Phase 2** | Data & Assets | Create the `recipes.js` file and gather placeholder images |
| **Phase 3** | Core UI | Build the Recipe Card component and Home Screen FlatList |
| **Phase 4** | Navigation | Connect Home to Detail view passing data via props/params |
| **Phase 5** | Logic | Implement the Brew Timer and Filter logic |
| **Phase 6** | Polish | Add icons, refine styles, and test on Android/iOS Simulators |