# Day 01 — JSX & Components: Fix the Broken Profile Card

**Level:** Beginner  **Concept:** JSX & Components

JSX looks like HTML, but it is JavaScript. A **component** is a function that returns JSX. This exercise practises the rules JSX enforces that HTML does not.

---

## 1. The question

This code should show **two profile cards** on the page, but it does not work. Find and fix **every** mistake so it runs with no errors and no warnings in the browser console.

```jsx
// App.jsx (starter code — broken on purpose)
function profileCard() {
  const name = "Nimal";
  const role = "Frontend Intern";
  const skills = 3;

  return (
    <h2 style="color: teal">name</h2>
    <p class="role">Role: {role}</p>
    <img src="https://i.pravatar.cc/100">
    <p>Skills learned: skills</p>
    <label for="email">Email</label>
    <input id="email" type="email">
  );
}

export default function App() {
  return (
    <div>
      <profileCard />
      <profileCard />
    </div>
  );
}
```

> Hint: there are **7 kinds of mistakes**. Some crash the app, some show the wrong thing on screen, and some only appear as console warnings.

---

## 2. What you have to do

1. Fix all the mistakes so the page shows two profile cards with no console errors or warnings.
2. **Extra tasks**
   - Move the card into its own file, `ProfileCard.jsx`, and import it into `App.jsx`.
   - Show the name in uppercase using a JavaScript expression inside the JSX (don't change the `name` variable).
   - Show `Beginner` if `skills` is less than 5, otherwise `Improving`, using a ternary (`? :`).
3. **Answer in your own words**
   - Why can't a component return two elements side by side?
   - Why must a component name start with a capital letter?

---

## 3. The answer

### The 7 mistakes and their fixes

| # | Mistake | Fix | Why |
|---|---|---|---|
| 1 | `function profileCard` | `function ProfileCard` | Lowercase names are treated as HTML tags, not components |
| 2 | Several elements returned side by side | Wrap them in one `<div>` (or `<>...</>`) | A function can return only one value |
| 3 | `style="color: teal"` | `style={{ color: "teal" }}` | In JSX, `style` takes a JavaScript object, not a CSS string |
| 4 | `<h2>name</h2>`, `Skills learned: skills` | `{name}`, `{skills}` | Text outside `{ }` is shown as-is; only inside `{ }` is JavaScript |
| 5 | `class="role"` | `className="role"` | `class` is a reserved word in JavaScript |
| 6 | `<img ...>`, `<input ...>` not closed; no `alt` | `<img ... alt="..." />`, `<input ... />` | JSX requires every tag to be closed; `alt` describes the image for screen readers |
| 7 | `for="email"` | `htmlFor="email"` (or nest the input inside the label) | `for` is a reserved word in JavaScript |

Mistake 4 on screen: text outside `{ }` is shown as-is.

![Text vs curly braces](screenshots/Curly_braces_text_vs_javascript.png)

### Final solution

This version also uses **props**, so each card shows different data.

**`App.jsx`**

```jsx
import ProfileCard from "./ProfileCard";

export default function App() {
    return (
        <div>
            <ProfileCard
                name="Arunoda"
                role="Developer"
                skills={8}
            />

            <ProfileCard
                name="Pasindu"
                role="Business Analyst"
                skills={4}
            />
        </div>
    );
}
```

**`ProfileCard.jsx`**

```jsx
function ProfileCard({ name, role, skills }) {
    const status = skills >= 5 ? "Improving" : "Beginner";

    return (
        <div>
            <h2 style={{ color: "teal" }}>
                {name.toUpperCase()}
            </h2>

            <p className="role">Role: {role}</p>

            <img
                src="https://i.pravatar.cc/100"
                alt={`Photo of ${name}`}
            />

            <p>Skills learned: {skills} ({status})</p>

            <label>
                Email <input type="email" />
            </label>
        </div>
    );
}

export default ProfileCard;
```

**Output**

![Final output: two profile cards](screenshots/Final_output.png)

### Written answers

**Q1. Why can't a component return two elements side by side?**

JSX compiles to JavaScript function calls, and a function can return only **one value**. Two elements side by side would be two values:

```jsx
// What you write:
return (
  <h2>Hi</h2>
  <p>Text</p>
);

// What it becomes (invalid JavaScript, two values after return):
return jsx("h2", ...) jsx("p", ...);

// Wrapped: ONE value that contains the others
return jsx("div", { children: [jsx("h2", ...), jsx("p", ...)] });
```

So the elements must be wrapped in one parent: a `<div>`, or a Fragment `<>...</>` if you don't want an extra element in the HTML.

![Elements side by side vs wrapped in one div](screenshots/Q1_side_by_side_vs_wrapped.png)

**Q2. Why must a component name start with a capital letter?**

The capital letter changes what JSX compiles to:

```jsx
<profileCard />  →  jsx("profileCard")   // a string → treated as an HTML tag
<ProfileCard />  →  jsx(ProfileCard)     // a variable → your function is called
```

With a lowercase name, the browser looks for an HTML tag called `<profilecard>`. That tag doesn't exist, so your component never runs and nothing from it appears.

![Lowercase vs capitalised component name](screenshots/Q2_lowercase_vs_capital_component.png)

---

## 4. Concepts covered

| Concept | What it means |
|---|---|
| **JSX** | HTML-like syntax that compiles to JavaScript function calls. It looks like HTML but follows JavaScript's rules. |
| **Components** | Functions that return JSX. Their names start with a capital letter so React knows they are components, not HTML tags. |
| **Single parent element** | A component returns one value, so multiple elements are wrapped in a `<div>` or a Fragment `<>...</>`. |
| **Curly braces `{ }`** | Switch from text to JavaScript inside JSX. Used to show variables and run expressions like `{name.toUpperCase()}`. |
| **JSX attribute names** | Some HTML attributes are renamed because they are reserved words in JavaScript: `class` → `className`, `for` → `htmlFor`. |
| **The `style` prop** | Takes a JavaScript object with camelCase property names: `style={{ color: "teal", fontSize: "20px" }}`. |
| **Self-closing tags** | Every tag must be closed in JSX, including `<img />` and `<input />`. |
| **Props** | Values passed into a component like attributes (`<ProfileCard name="Arunoda" />`), so the same component can show different data. Strings use quotes; numbers and other values use `{ }`. |
| **Ternary operator** | `condition ? a : b` chooses between two values inside JSX, e.g. showing "Beginner" or "Improving". |
| **Importing / exporting components** | Each component can live in its own file (`export default`) and be used elsewhere (`import`). |
| **Accessibility basics** | Every image needs an `alt` description, and each input should be connected to its label (e.g. by nesting the input inside the `<label>`). |

---

> There are other ways to solve this exercise too (for example, using a Fragment instead of a `<div>`, or writing the ternary directly inside the JSX). This is one clean solution.
