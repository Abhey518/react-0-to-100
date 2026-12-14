# Day 02 — Fix the broken Book Cards (Props)

## 1. The question

The app should show **two book cards**, but the starter code is broken. The task is to fix every mistake so the page matches the expected output, with no errors or warnings in the browser console.

**Starter code**

```jsx
// App.jsx
import BookCard from "./BookCard";
import Badge from "./Badge";

export default function App() {
  return (
    <div>
      <BookCard
        title="Madol Doova"
        author={ name: "Martin Wickramasinghe", country: "Sri Lanka" }
        price="1500"
        inStock="false"
      >
        <Badge>Best seller</Badge>
      </BookCard>

      <BookCard
        title="Atomic Habits"
        author={{ name: "James Clear", country: "USA" }}
        price={2800}
        inStock={true}
        deliveryFee={0}
      />
    </div>
  );
}
```

```jsx
// BookCard.jsx
function BookCard(title, author, price, inStock, deliveryFee, children) {
  return (
    <div className="book-card">
      <h2>{title}</h2>
      <p>By {author} ({author.country})</p>
      <p>Price: Rs. {price}</p>
      <p>With delivery: Rs. {price + deliveryFee}</p>
      <p>{inStock ? "In stock" : "Out of stock"}</p>
    </div>
  );
}

export default BookCard;
```

```jsx
// Badge.jsx
export default function Badge({ text }) {
  return (
    <span style={{ background: "gold", padding: "2px 8px" }}>
      {text}
    </span>
  );
}
```

**Expected output**

| | Card 1 | Card 2 |
| --- | --- | --- |
| Title | Madol Doova | Atomic Habits |
| Author line | By Martin Wickramasinghe (Sri Lanka) | By James Clear (USA) |
| Price | Rs. 1500 | Rs. 2800 |
| With delivery | Rs. 1850 (default fee is 350) | Rs. 2800 (free delivery) |
| Stock | Out of stock | In stock |
| Badge | gold "Best seller" badge | no badge |

## 2. What has to be done

1. Find and fix all **7 mistakes** (one stops compiling, one crashes, three show wrong values, two together hide the badge).
2. Extra tasks:
   - Add an `onSale` prop to Card 2 using the shorthand `<BookCard onSale />` and show `🔥 On sale` only when it is true.
   - Give `Badge` a `color` prop with a default of `"gold"`, and add `<Badge color="lightgreen">New</Badge>` inside Card 2.
   - Store Card 2's data in an object `atomicHabits` and pass it with the spread syntax `<BookCard {...atomicHabits} />`.
3. Answer two questions:
   - Why did `price="1500"` plus 350 not give 1850? What changes with `price={1500}`?
   - What is `children`, and where does its value come from?

## 3. The answer

### The 7 mistakes and their fixes

| # | Mistake | Fix |
| --- | --- | --- |
| 1 | `author={ name: ..., country: ... }`: single braces, so the code doesn't compile | `author={{ ... }}`: outer `{ }` = JavaScript, inner `{ }` = the object |
| 2 | `BookCard(title, author, ...)`: props not destructured | `BookCard({ title, author, ... })`: React passes **one** props object |
| 3 | `{author}` tries to show a whole object (crash) | `{author.name}` |
| 4 | `price="1500"` is a string, so delivery showed `1500350` | `price={1500}` |
| 5 | `inStock="false"`: a non-empty string counts as true | `inStock={false}` |
| 6 | No default for `deliveryFee`, so `1500 + undefined` = `NaN` | `deliveryFee = 350` inside the `{ }` |
| 7 | The badge never appeared | `BookCard` renders `{children}`, and `Badge` uses `{ children }` instead of `{ text }` |

### Final solution

```jsx
// App.jsx
import BookCard from "./BookCard";
import Badge from "./Badge";

const atomicHabits = {
  title: "Atomic Habits",
  author: { name: "James Clear", country: "USA" },
  price: 2800,
  inStock: true,
  deliveryFee: 0,
  onSale: true,
};

export default function App() {
  return (
    <div>
      <BookCard
        title="Madol Doova"
        author={{ name: "Martin Wickramasinghe", country: "Sri Lanka" }}
        price={1500}
        inStock={false}
      >
        <Badge>Best seller</Badge>
      </BookCard>

      <BookCard {...atomicHabits}>
        <Badge color="lightgreen">New</Badge>
      </BookCard>
    </div>
  );
}
```

```jsx
// BookCard.jsx
function BookCard({ title, author, price, inStock, deliveryFee = 350, onSale, children }) {
  return (
    <div className="book-card">
      <h2>{title}</h2>
      <p>By {author.name} ({author.country})</p>
      <p>Price: Rs. {price}</p>
      <p>With delivery: Rs. {price + deliveryFee}</p>
      <p>{inStock ? "In stock" : "Out of stock"}</p>
      {onSale ? <p>🔥 On sale</p> : null}
      {children}
    </div>
  );
}

export default BookCard;
```

```jsx
// Badge.jsx
function Badge({ color = "gold", children }) {
  return (
    <span style={{ background: color, padding: "2px 8px" }}>
      {children}
    </span>
  );
}

export default Badge;
```

### Written answers

**Q1: Why did `price="1500"` plus 350 not give 1850? What changes with `price={1500}`?**

When a prop is written in quotes, like `price="1500"`, it is always passed as a **string**. In JavaScript, when one side of `+` is a string, `+` **joins the two values as text** instead of adding them. So `"1500" + 350` gives `"1500350"`.

When the prop is written with curly braces, like `price={1500}`, the `{ }` marks it as a JavaScript value, and `1500` without quotes is a **number**. So `1500 + 350` is real addition and gives `1850`.

> **Rule:** quotes = always a string. `{ }` = a JavaScript value that keeps its own type (number, boolean, object…). So `{"1500"}` is still a string.

![Price as a string vs as a number](screenshots/Q1_price_string_vs_number.png)

**Q2: What is `children`, and where does its value come from?**

`children` is a special prop that React fills in automatically. It holds **whatever is written between the opening and closing tags** of a component. That can be text, HTML elements or other components.

```jsx
<BookCard title="Madol Doova">
  <Badge>Best seller</Badge>   {/* ← BookCard's children */}
</BookCard>

<Badge>Best seller</Badge>     {/* "Best seller" is Badge's children */}
```

The component receives it like any other prop (`function Badge({ children })`) and decides where to show it with `{children}`. If the component's JSX never includes `{children}`, the content between the tags is not shown on the page.

> **Short version:** normal props are written *as attributes* (`title="..."`). `children` is written *between the tags*. It lets one component wrap other content without knowing in advance what that content will be.

![BookCard without children vs with children](screenshots/Q2_children_missing_vs_shown.png)

## 4. Concepts covered

| Concept | Explanation |
| --- | --- |
| Props | Data passed from a parent component into a child, written like HTML attributes. |
| Receiving props | React calls a component with one props object; `{ }` in the function parameters takes each prop out by name (destructuring). |
| String vs `{ }` values | Quotes always give a string; `{ }` passes a JavaScript value with its own type (number, boolean, object). |
| Object props | An object is passed with double braces: `{{ name: "..." }}`. The outer braces mean JavaScript, the inner braces make the object. |
| Showing object values | An object can't be shown directly in JSX; one of its values is shown instead, like `{author.name}`. |
| Boolean props | `{true}` / `{false}` are real booleans. `"false"` in quotes is a string, and any non-empty string counts as true. |
| Boolean shorthand | Writing a prop name alone (`<BookCard onSale />`) is the same as `onSale={true}`. |
| Default values | `deliveryFee = 350` in the destructuring is used when the prop is not passed. |
| `children` | The content written between a component's opening and closing tags; shown with `{children}`. |
| Spread props | `{...object}` passes every key of an object as its own prop. |
| Ternary with `null` | `{condition ? <p>...</p> : null}` shows an element only when the condition is true; `null` shows nothing. |

> There are other ways to write this solution, such as using `props.title` instead of destructuring, or `{onSale && <p>🔥 On sale</p>}` instead of a ternary. This is one clean solution.
