# React & Next.js: Learn It, Then Revise It

Your notes, rebuilt: reordered **bottom-up** (easiest first), gaps filled, a few imprecise points corrected, and every chapter ends with a 30-second recap.

- Written for **React 19** and **Next.js 15 (App Router)**. Newer Next.js majors keep these ideas but change caching and some file conventions, so check the upgrade guide for your installed version.
- Tags: **[NEW]** = topic I added. **[UPDATED]** = your note corrected or sharpened. No tag = your original idea, kept.
- Each card is: **rule → code → why/how it breaks**. "Common mistake" lines show the symptom you will actually see.

## How to study with this file

1. **Learn:** read one chapter, typing out the code (don't paste).
2. **Recall:** cover the code, then rewrite each card from memory.
3. **Revise:** Part 3 has cheat sheets, an error lookup table, and a quiz. Revise on day 1, 2, 4, 7, 14.

## The 5 big ideas (everything else is detail)

1. **UI = f(props, state).** Same inputs, same screen. React re-runs your function when state changes.
2. **Data flows down (props), events flow up (handlers/setters).**
3. **Never mutate, always replace.** New array, new object, new value.
4. **Next.js: server by default, client only at the leaves** (where you need clicks, state, or browser APIs).
5. **Folders are URLs.** The file tree *is* your routing table.

## Contents

- **Part 1: React**
  1. Foundations: components & JSX
  2. Components & props
  3. State
  4. Inputs, forms & derived data
  5. Conditional rendering & lists
  6. Beyond the basics: lifting state, effects, refs, context, hooks rules
- **Part 2: Next.js (App Router)**
  1. Routing basics
  2. Layouts & navigation
  3. Server vs Client components
  4. Data fetching, caching & rendering modes
  5. Loading, errors & 404s
  6. Mutations: Server Actions & forms
  7. API routes, metadata, images & what's next
- **Part 3: Revision**
  - Cheat sheets · Error lookup · Self-test quiz · Practice projects · What to learn next

---

# PART 1: REACT

## Chapter 1: Foundations: components & JSX

*Everything in React is a function that returns what the screen should look like.*

### R1 · React builds UIs from components

```jsx
function App() {
  return <h1>Hello, React!</h1>;
}
```

- A **component** is a JavaScript function that returns JSX
- **JSX** = the HTML-looking syntax inside JavaScript
- You describe *what* to show; React updates the browser
- Whatever `App` returns is what gets rendered
- In a Vite project you work in `App.jsx`; `index.html` and `main.jsx` are plumbing

### R2 · JSX is not HTML: three differences

```jsx
<div className="box" tabIndex={0}>
  <label htmlFor="n">Name</label>
  <input id="n" />
  <br />
</div>
```

- `className` instead of `class` (`class` is reserved in JavaScript)
- Every tag must close: `<input />`, `<br />`
- camelCase attributes: `onClick`, `tabIndex`
- **[NEW]** `htmlFor` instead of `for`
- **[NEW]** Inline style is an object: `style={{ color: 'red' }}` (outer braces = JS, inner = object)
- **[NEW]** JSX comments: `{/* like this */}`

> **Common mistake:** writing `class="box"`. React warns: *Invalid DOM property `class`. Did you mean `className`?*

### R3 · The one-parent rule

```jsx
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
);
```

- A function returns one value, so all JSX needs **one root element**
- Two top-level elements side by side = build error
- Fix: wrap in a `<div>`, or **[NEW]** use a Fragment `<>...</>` (groups elements without adding an extra DOM node)
- **[NEW]** Wrap multi-line JSX in `( )` after `return`

> **Common mistake:** `return` followed by a line break, then the JSX. JavaScript inserts a semicolon and the component returns `undefined`. Always open the `(` on the same line as `return`.

### R4 · Curly braces = JavaScript inside JSX

```jsx
const name = 'Ada';
return <p>Hello, {name}!</p>;   // Hello, Ada!
```

- `{name}` evaluates the variable and renders its value
- Without braces, what you type is literal text
- Braces take any **expression**: `{price * quantity}`, `{name.toUpperCase()}`, `{shout('hello')}`
- Mix text and braces freely: `<p>Total: {price * quantity}</p>`
- **[UPDATED]** Statements (`if`, `for`) are not expressions, so they can't go in braces. That is exactly why JSX uses **ternaries, `&&`, and `.map()`**

### R5 · Dynamic attributes

```jsx
<img src={url} className={level} />
<button className={isActive ? 'tab active' : 'tab'}>Home</button>
```

- `className={level}`: the attribute value comes from JavaScript
- Any attribute can be dynamic: `id`, `src`, `className`...
- **[NEW]** Dynamic class names are just a ternary inside braces

> **Common mistake:** `className="{level}"` (quotes around braces) sets the literal text `{level}`.

**Chapter in 30 seconds**
- Component = function returning JSX, name starts with a capital letter
- JSX needs one root, `className`, closed tags, camelCase attributes
- `{ }` = "JavaScript here", for expressions only

---

## Chapter 2: Components & props

*A component is a template; props are the blanks you fill in.*

### R6 · A component is a function returning JSX

```jsx
function Header() {
  return <h1>My Blog</h1>;
}

<Header />
```

- Names start with a **Capital Letter**: `<Header />` is yours, `<header>` is HTML
- Use it like a self-closing tag
- React calls your function and renders what it returns

> **Common mistake:** naming it `header`. React treats lowercase tags as HTML elements, so your component never runs.

### R7 · Define once, use many times, compose into pages

```jsx
function Title()  { return <h1>My Blog</h1>; }
function Footer() { return <p>(c) 2026</p>; }

export default function App() {
  return (
    <div>
      <Title />
      <Star /><Star /><Star />   {/* 3 independent copies */}
      <Footer />
    </div>
  );
}
```

- Each use renders a **fresh copy**. Edit the function once and every copy updates
- Helpers live above `App`; only `App` has `export default` (it's what `main.jsx` renders)
- The `return` reads like the page, top to bottom; each block hides its own markup
- **[NEW]** Real projects use **one component per file**: `import Title from './Title'`. File name = component name

### R8 · Props pass data into a component

```jsx
function Greeting({ name }) {
  return <p>Hello, {name}!</p>;
}

<Greeting name="Ada" />
<Greeting name="Linus" />
```

The prop pipeline is always three steps:

1. **Receive:** `function Greeting({ name })`
2. **Use in JSX:** `Hello, {name}!`
3. **Pass:** `<Greeting name="Ada" />`

- Same component + different props = different output
- One definition, each use configured by its own values. Every list, menu, and feed on the web is this pattern

### R9 · Several props, and types

```jsx
function Product({ name, price }) {
  return <p>{name} costs ${price}</p>;
}

<Product name="Laptop" price={999} />
<Score points={97} done />
```

- List every prop in the destructuring: `{ name, price }`
- **Quotes pass strings, braces pass real values** (numbers stay numbers; also booleans, arrays, objects, functions)
- **[NEW]** `<Item done />` is shorthand for `done={true}`

> **Common mistake:** `price="999"` is the **string** `"999"`, so `price + 1` gives `"9991"`. Use `price={999}`.

### R10 · Defaults and read-only props **[NEW]**

```jsx
function Button({ label = 'Click', color = 'blue' }) {
  return <button className={color}>{label}</button>;
}

<Button />                    // Click, blue
<Button label="Save" />       // Save, blue
```

- Default values go in the destructuring
- **Props are read-only.** Never write `props.x = ...`
- Data only flows **down** (parent to child). To let a child change data, the parent passes a **function** as a prop (see *Lifting state up*)
- `<Button {...props} />` spreads all props through; use sparingly

### R11 · `children` = whatever you nest between the tags

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>;
}

<Card>
  <p>Any content!</p>
</Card>
```

- Received like any prop: `{ children }`
- The wrapper supplies the frame; the parent supplies the content
- **[NEW]** Any prop can hold JSX too: `<Panel icon={<Star />} />`

**Chapter in 30 seconds**
- Props = the function's parameters; destructure them
- Strings in quotes, everything else in braces
- Props are read-only; `children` is the nested content

---

## Chapter 3: State

*State is a component's memory. Changing it makes React re-run the component.*

### R12 · How React updates the screen **[NEW]**

```text
TRIGGER             RENDER                       COMMIT
setState called  →  React calls your component   →  React updates only the
(or first load)     function to get new JSX         DOM parts that changed
```

- **Render must be pure:** same props + state in, same JSX out. No side effects while rendering
- When a component re-renders, its **children re-render too**
- State lives *between* renders; ordinary local variables are reset every render

### R13 · `useState` = component memory

```jsx
import { useState } from 'react';

const [count, setCount] = useState(0);
```

- `count`: current value · `setCount`: changes it · `0`: starting value
- **Never assign directly:** `setCount(5)` re-renders; `count = 5` changes nothing on screen

> **Common mistake:** `count = count + 1` or `count++`. The variable changes but React is never told, so nothing re-renders.

### R14 · Events trigger state

```jsx
<button onClick={() => setCount(count + 1)}>+1</button>
<button onClick={handleClick}>Save</button>   {/* named handler: no () */}
```

- Pass a **function**: the arrow runs on click, not on render
- The loop: **click → setter → re-render → new value on screen**

> **Common mistake:** `onClick={setCount(count + 1)}` calls the setter **while rendering**, which triggers a render, which calls it again. Error: *Too many re-renders*.

### R15 · The setter takes any new value

```jsx
setPoints(points + 5);
setPoints(points * 2);
setPoints(0);
```

- Different buttons = different handlers on the same state
- The expression is evaluated first; the setter receives the result

### R16 · Multiple states: call `useState` again

```jsx
const [cats, setCats] = useState(0);
const [dogs, setDogs] = useState(0);
```

- Each call is fully independent, with its own setter
- Updating one never touches the other
- **[NEW]** Group values into one object only if they always change together

> **Common mistake:** `setCats(dogs + 1)` compiles fine and is still wrong. Check which setter uses which value.

### R17 · Boolean state = a switch

```jsx
const [isOpen, setIsOpen] = useState(false);

<button onClick={() => setIsOpen(!isOpen)}>Menu</button>
{isOpen ? <p>Visible!</p> : null}
```

- `!` flips the boolean, so one button both opens and closes
- Rendering `null` renders nothing: the element doesn't exist

### R18 · State is a snapshot: use the updater form **[NEW]**

```jsx
function addThreeWrong() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);      // result: +1 only
}

function addThreeRight() {
  setCount(c => c + 1);
  setCount(c => c + 1);
  setCount(c => c + 1);     // result: +3
}
```

- Inside one render, `count` **never changes**: it's a snapshot, so all three lines see the same value
- React **batches** updates and re-renders once after the handler finishes
- Use `setX(prev => ...)` whenever the new value depends on the previous one
- `console.log(count)` right after `setCount(...)` still prints the **old** value

### R19 · Update objects and arrays immutably **[NEW]**

```jsx
setUser({ ...user, age: 31 });                          // change a field
setList([...list, newItem]);                            // add
setList(list.filter(x => x.id !== id));                 // remove
setList(list.map(x => x.id === id ? { ...x, done: true } : x));  // edit one
```

- **Never mutate state:** no `push`, `splice`, `arr[0] = x`, `obj.key = v`
- React compares by reference: the same array/object means "nothing changed", so no re-render
- `sort()` and `reverse()` mutate too, so copy first: `[...list].sort(...)`

> **Common mistake:** `list.push(x); setList(list);` The screen doesn't update because it is the same array.

**Chapter in 30 seconds**
- `const [value, setValue] = useState(initial)`; only the setter changes it
- New value depends on old? `setX(prev => ...)`
- Arrays and objects: always make a **copy**

---

## Chapter 4: Inputs, forms & derived data

*State owns the data. The screen is just a display of it.*

### R20 · In a controlled input, state owns the text

```jsx
<input value={name} onChange={(e) => setName(e.target.value)} />
<button onClick={() => setName('')}>Clear</button>
```

- `value={name}`: the box always displays the state
- `onChange`: every keystroke calls the setter with `e.target.value`
- **Both wires are required:** remove either and the loop breaks
- Code can change the box too: `setName('')` clears it. No reaching into the DOM

> **Common mistake:** `value` without `onChange`: the input is frozen and React warns it is read-only.

### R21 · Show state anywhere; derive, don't duplicate

```jsx
<p>{message.length} characters</p>
<p>{name === '' ? 'Type your name' : 'Hello, ' + name + '!'}</p>
```

- State is just a variable: display it in any other element
- A ternary handles the empty box with a friendly prompt
- **If you can compute it from existing state, don't store it in state**
- Derived expressions recompute automatically on every render
- **[NEW]** Example: `const fullName = first + ' ' + last;` (no `useState` for `fullName`)

### R22 · Event handlers & `preventDefault` **[NEW]**

```jsx
function handleSubmit(e) {
  e.preventDefault();        // stop the page reload
  console.log(name);
}

<form onSubmit={handleSubmit}>
  <input value={name} onChange={e => setName(e.target.value)} />
  <button type="submit">Send</button>
</form>
```

- Handlers receive an **event object**; `e.target` is the element that fired it
- Naming convention: handler = `handleX`, prop = `onX`
- Need to pass an argument? Wrap it: `onClick={() => remove(id)}`

> **Common mistake:** `onClick={remove(id)}` runs during render (same bug as `setCount(...)` in R14).

### R23 · Forms with many fields **[NEW]**

```jsx
const [form, setForm] = useState({ name: '', email: '' });

function handleChange(e) {
  setForm({ ...form, [e.target.name]: e.target.value });
}

<input name="email" value={form.email} onChange={handleChange} />
```

- `[e.target.name]` is a **computed key**: one handler serves every input
- Each input needs a `name` attribute that matches the state key
- Checkboxes read `e.target.checked`; `<select>` works like `<input>` (`value` + `onChange`)

**Chapter in 30 seconds**
- Input = `value` + `onChange` (both)
- Don't store what you can calculate
- Forms: `onSubmit` + `e.preventDefault()`

---

## Chapter 5: Conditional rendering & lists

*Show or hide with expressions; build repeated UI from arrays.*

### R24 · Ternary = either/or inside JSX

```jsx
{isLoggedIn ? 'Welcome back!' : 'Please log in'}
{isLoggedIn ? <Dashboard /> : <LoginForm />}
```

- Condition first, then the true value, then the false value
- Both sides can be full JSX elements
- **Exactly one side renders.** Pair it with state and the page switches live

### R25 · `&&` = show-or-nothing

```jsx
{unread > 0 && <span>{unread} new messages</span>}
```

- Left side true → the right side renders
- Left side false → nothing renders at all
- Same as `{cond ? <X /> : null}` when `cond` is a boolean (the ternary with the `: null` chopped off)

> **Common mistake:** `{unread && <span>...</span>}` with `unread = 0` renders a literal **`0`** on screen. Write `unread > 0 &&`.

### R26 · What actually renders? **[NEW]**

| Value | Renders |
|---|---|
| `false`, `true`, `null`, `undefined` | **nothing** |
| `''` (empty string) | nothing visible |
| `0`, `NaN` | the text `0` / `NaN` |
| a string or number | the text |
| an array of JSX | each item |
| a plain object `{...}` | **error:** *Objects are not valid as a React child* |

### R27 · Early return for loading / empty / error **[NEW]**

```jsx
function Dishes({ dishes, loading, error }) {
  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Something went wrong.</p>;
  if (dishes.length === 0) return <p>No dishes yet.</p>;

  return <ul>{dishes.map(d => <li key={d.id}>{d.name}</li>)}</ul>;
}
```

- Cleanest way to handle the "not ready" states before the main UI
- Early returns must come **after** all hooks (see *Rules of hooks*)

### R28 · `map` turns an array into elements

```jsx
{fruits.map((fruit) => <li key={fruit}>{fruit}</li>)}
```

- One element per item: React renders the whole array
- Always put a unique `key` on the element you return
- The list is **derived from the data**: add an item, the list grows by itself

### R29 · Keys = identity across renders

```jsx
{todos.map(todo => <TodoItem key={todo.id} todo={todo} />)}
```

- Every element returned from `map` needs a stable, unique key
- Keys let React match old and new items, **moving** elements instead of rebuilding them
- Best: a real id, `key={todo.id}`
- Last resort: the array index. It breaks reordering, because position isn't identity
- **[NEW]** Keys only need to be unique among **siblings**, not globally
- **[NEW]** The key goes on the outermost element returned by `map`; it is not readable as a prop inside the child
- **[NEW]** Never use `Math.random()` as a key: a new key every render means the component is destroyed and recreated each time

> **Common mistake:** missing key. Warning: *Each child in a list should have a unique "key" prop.*

### R30 · Subsets: `filter`, then `map`

```jsx
{numbers
  .filter((n) => n % 2 === 0)
  .map((n) => <li key={n}>{n}</li>)}
```

- `filter` keeps items where the condition is true
- `map` turns the survivors into elements
- Every "show only..." feature is this chain
- **[NEW]** Sorting: `[...items].sort((a, b) => a.price - b.price)` (copy first, `sort` mutates)
- **[NEW]** Handle empty results: `list.length === 0 ? <p>Nothing here</p> : <ul>...</ul>`

**Chapter in 30 seconds**
- Either/or → ternary; show-or-nothing → `cond && ...` (boolean left side!)
- Lists → `map` + stable `key`; subsets → `filter` then `map`
- `0` renders; `false`/`null`/`undefined` don't

---

## Chapter 6: Beyond the basics

*The pieces that make real apps work. This is where most beginners get stuck, so go slowly.*

### R31 · Lifting state up **[NEW]**

```jsx
function Parent() {
  const [text, setText] = useState('');
  return (
    <>
      <Input value={text} onChange={setText} />
      <Preview text={text} />
    </>
  );
}
```

- Two components need the same data? Move the state to their **nearest common parent**
- Parent passes the **value down** as a prop and the **setter/handler down** as a prop
- One source of truth. **Data down, events up**
- Children shouldn't copy a prop into their own state "just in case"

### R32 · `useEffect` = sync with the outside world **[NEW]**

```jsx
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]);
```

| Dependency array | When the effect runs |
|---|---|
| none | after **every** render (rarely what you want) |
| `[]` | once, after the first render |
| `[a, b]` | after the first render, and whenever `a` or `b` changes |

- Runs **after** render, never during it
- Use for: timers, subscriptions, event listeners, fetching in client components, syncing with non-React code
- **Don't** use for: values you can calculate while rendering, or reacting to a click (use the handler)
- In development, Strict Mode runs effects **twice** on purpose, to expose missing cleanup

> **Common mistake:** `setState` inside an effect with no dependency array = infinite loop. Missing a dependency = stale values.

### R33 · Effect cleanup & the client fetch pattern **[NEW]**

```jsx
useEffect(() => {
  const id = setInterval(() => setSecs(s => s + 1), 1000);
  return () => clearInterval(id);        // cleanup
}, []);

useEffect(() => {
  let ignore = false;
  fetch('/api/dishes')
    .then(r => r.json())
    .then(data => { if (!ignore) setDishes(data); });
  return () => { ignore = true; };
}, []);
```

- Return a function to **undo** what the effect started (timers, listeners, subscriptions)
- The `ignore` flag stops an old response from overwriting newer state
- In Next.js, prefer fetching in **server components**; for real client-side data use SWR or TanStack Query

### R34 · `useRef`: a value that survives renders **[NEW]**

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />
<button onClick={() => inputRef.current.focus()}>Focus</button>
```

- A box with a `.current` value that **persists across renders**
- Changing `.current` does **not** cause a re-render
- Use for: DOM elements (focus, scroll), timer ids, "previous value"
- If it shows on screen, it's **state**, not a ref
- Don't read or write `ref.current` while rendering

### R35 · Context: skip the prop drilling **[NEW]**

```jsx
const ThemeContext = createContext('light');

<ThemeContext.Provider value="dark">
  <App />
</ThemeContext.Provider>

const theme = useContext(ThemeContext);   // in any descendant
```

- **Prop drilling** = passing props through many layers that don't use them
- Context lets any descendant read a value directly. Good for theme, current user, language
- Every consumer re-renders when the value changes, so don't put fast-changing data in it
- React 19 also accepts `<ThemeContext value="dark">` directly
- In Next.js, providers must be `'use client'` components that wrap `{children}`

### R36 · Custom hooks: reuse logic **[NEW]**

```jsx
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn(o => !o);
  return [on, toggle];
}

const [open, toggleOpen] = useToggle();
```

- A function whose name starts with `use` and calls other hooks
- Shares **logic**, not state: every call gets its own separate state

### R37 · Rules of hooks **[NEW]**

- Call hooks **only at the top level** of a component or custom hook
- Never inside `if`, loops, or nested functions
- Only inside components or other hooks
- React tracks hooks by **call order**, so the order must be identical every render
- Early `return`s go **after** all hooks

> **Common mistake:** a hook inside an `if`. Error: *React Hook "useState" is called conditionally.*

### R38 · Know these exist **[NEW]**

- `useReducer`: state with many kinds of updates (a `reducer(state, action)` function)
- `useMemo` / `useCallback` / `React.memo`: performance tools. **Measure first;** don't add them by default
- `useId`, `useTransition`, `Suspense`: later topics

**Chapter in 30 seconds**
- Shared state lives in the **common parent**; pass it down
- Effect = after render, with a dependency array and a cleanup
- Hooks: top level only, same order every render

---

# PART 2: NEXT.JS (App Router)

## Chapter 1: Routing basics

*Next.js is React plus the missing pieces: routing, data, and mutations.*

### N1 · Next.js = React + the missing pieces

- **Routing:** a folder is a URL
- **Data:** components run on the server and can `await` data before the page is sent
- **Mutations:** a function can save data, no hand-written API
- **[NEW]** Also built in: images, fonts, metadata, API routes, build optimizations
- Same components, props, and JSX as React. Next.js is the building around them

### N2 · Special filenames (exact names, not a convention)

| File | Job |
|---|---|
| `page.jsx` | makes its folder a visitable URL (`app/page.jsx` = `/`) |
| `layout.jsx` | wraps the pages beneath it; the root layout holds `<html>`/`<body>` |
| `loading.jsx` | loading UI while the page's data arrives |
| `error.jsx` | error UI if the page throws |
| `not-found.jsx` | the 404 screen |
| `route.js` | an API endpoint (not a page) |
| `globals.css` | app-wide styles |

### N3 · Folders are routes

```text
app/page.jsx                 ->  /
app/about-us/page.jsx        ->  /about-us
app/menu/drinks/page.jsx     ->  /menu/drinks
```

- A folder in `app/` is one URL segment; nested folders make nested URLs
- A folder is a route **only if it holds a `page.jsx`**. Otherwise it's just a container
- The folder name **is** the URL segment: lowercase and hyphenated
- **[NEW]** `(group)` folders (in parentheses) organize files or share a layout **without** appearing in the URL
- **[NEW]** `_private` folders (underscore) are never routed

> **Common mistake:** new folder gives a 404. Check that the file is named exactly `page.jsx` and is the default export.

### N4 · A page is a normal React component

```jsx
// app/about/page.jsx   ->  /about
export default function About() {
  return <h1>About us</h1>;
}
```

- Adding a page is two moves: **make a folder, put a `page.jsx` in it**
- Must be the file's **default export**
- The URL comes from the file's location, never the component's name

### N5 · In-app links use `Link`

```jsx
import Link from 'next/link';

<Link href="/about">About</Link>
<Link href={`/menu/${slug}`}>Details</Link>
```

- Renders a real `<a>`, but swaps only what changed: no reload, state survives
- Plain `<a href>` restarts the whole app: save it for links that leave your site
- **[NEW]** Visible links are **prefetched** in production, so navigation feels instant

### N6 · Dynamic segments **[UPDATED]**

```jsx
// app/menu/[slug]/page.jsx
export default async function Dish({ params }) {
  const { slug } = await params;
  return <h1>{slug}</h1>;
}
```

- A `[bracketed]` folder matches any segment in that position
- The key's name comes from the folder: `[slug]` gives you `slug`
- **`params` is a Promise in Next 15:** `await` it inside an async component
- Values are always **strings**
- **[NEW]** Variations: `[...slug]` catch-all, `[[...slug]]` optional catch-all, and several in a row: `app/blog/[year]/[slug]`
- **[UPDATED]** In a *client* component page you can't `await`; unwrap with React's `use(params)`

> **Common mistake:** forgetting `await`. Next 15 warns you; later versions give `slug` as `undefined` and the page renders wrong.

### N7 · Project setup & commands **[NEW]**

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev      # development server (http://localhost:3000)
npm run build    # production build (shows static vs dynamic routes)
npm run start    # run the production build
```

```text
app/        routes, layouts, components
public/     static files, served from / (e.g. public/logo.png -> /logo.png)
lib/        your own helpers (data access, utils)
.env.local  secrets (never commit)
```

- If you accepted the default import alias, `@/lib/data` means `<project root>/lib/data`

**Chapter in 30 seconds**
- Folder = URL segment; `page.jsx` makes it visitable
- `[slug]` = dynamic; `await params`
- `Link` for in-app navigation, `<a>` for external

---

## Chapter 2: Layouts & navigation

*Layouts persist; pages swap. Navigation changes only what changed.*

### N8 · The root layout

```jsx
// app/layout.jsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>...</nav>
        {children}
      </body>
    </html>
  );
}
```

- **Required**, and the only file that renders `<html>` and `<body>`
- Receives the matched page as `children`: always render `{children}`
- Write a nav once here: it's on every route and **never re-mounts**
- Markup before `{children}` appears above the page, after it appears below
- It **persists across navigation**, so its state survives, and it can't read the page's `searchParams`

### N9 · Nested layouts

```text
app/layout.jsx              (root: html, body, site nav)
app/dashboard/layout.jsx    (dashboard sidebar)
app/dashboard/page.jsx      (the page)
```

- A `layout.jsx` in any folder wraps that folder's routes, **and only those**
- They nest outside-in: root layout → section layout → page
- No `<html>` or `<body>`: just a component rendering `{children}`
- A layout receives `params` only for **its own** segment and above

### N10 · Highlight the current page: `usePathname`

```jsx
'use client';

import { usePathname } from 'next/navigation';

const pathname = usePathname();   // '/menu' on /menu

<Link
  href="/menu"
  className={pathname === '/menu' ? 'nav-link active' : 'nav-link'}
>
  Menu
</Link>
```

- It's a hook, so the file needs `'use client'`
- Returns just the path as a string: no domain, no query string
- The nav lives in the layout, so it survives every navigation and re-renders when the pathname changes

### N11 · Navigate from code: `useRouter`

```jsx
'use client';
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/thanks');
```

- `push` adds to history · `replace` swaps the current entry · `back` steps back · `refresh` re-runs the server render
- Import from `next/navigation`, **never** the old `next/router`
- It's a hook, so `'use client'`
- Just clicking to go somewhere? Use `<Link>`. `router.push` is for navigation as a **consequence** (after a save, after login)
- **[NEW]** In server code (a Server Component or Server Action) use `redirect('/somewhere')` instead

### N12 · The URL is state: `searchParams` (server)

```jsx
export default async function MenuPage({ searchParams }) {
  const { category } = await searchParams;
  // /menu?category=drinks  ->  'drinks'
}
```

- `searchParams` is a **Promise**: `await` it, then destructure the plain object
- Every value is a **string** (or `undefined`): `?page=2` gives `'2'`
- Filter on the server → the link is **shareable, bookmarkable, and survives reloads**
- **[NEW]** Reading `searchParams` makes the page **dynamic** (rendered per request)

### N13 · `useSearchParams` (client)

```jsx
'use client';
import { useSearchParams } from 'next/navigation';

const searchParams = useSearchParams();
const category = searchParams.get('category');   // string or null
```

- Client side it's a different API: it returns a `URLSearchParams`, which you read with `.get()`
- **[NEW]** In production builds Next may require a `<Suspense>` boundary around components that use it

**Chapter in 30 seconds**
- Layout = persistent shell with `{children}`; root layout owns `<html>`/`<body>`
- Hooks (`usePathname`, `useRouter`, `useSearchParams`) → `'use client'`
- Server code: `await searchParams`, `redirect()`

---

## Chapter 3: Server vs Client components

*The single most important idea in the App Router.*

### N14 · Two kinds of component

- **Server** (the default): runs once on the server, can be `async`, ships no JavaScript, but is a finished snapshot: **no state, no clicks**
- **Client** (`'use client'`): the only kind that gets hooks, event handlers, and browser APIs; its code is downloaded and run in the browser

**Ask: "does this piece need to respond to the user?" If not, leave it on the server.**

### N15 · Which one can do what? **[NEW]**

| Need | Server | Client |
|---|:---:|:---:|
| `async` / `await` in the component | yes | no |
| Read a database or file directly | yes | no |
| Use secrets (API keys) | yes | no |
| `useState`, `useEffect`, other hooks | no | yes |
| `onClick`, `onChange`, other handlers | no | yes |
| Browser APIs (`window`, `localStorage`) | no | yes |
| Adds JavaScript to the browser | no | yes |

### N16 · Two rules of `'use client'`

```jsx
'use client';

import { useState } from 'react';
```

- It must be the **first line of the file**: below an import it's just a string and silently does nothing
- It marks the **whole file**, and spreads to everything the file imports and renders

### N17 · Push `'use client'` down to the leaves

- Extract the interactive bit into its own **small file** and mark that: the page stays a server component
- A server component rendering a client component is completely normal
- An `onClick` in a server component throws: handlers are functions, and functions must live in a client file

```jsx
// app/menu/page.jsx   (server)         // LikeButton.jsx  ('use client')
<h1>Menu</h1>                            export default function LikeButton() {
<LikeButton />                             const [n, setN] = useState(0);
                                           return <button onClick={() => setN(n + 1)}>{n}</button>;
                                         }
```

### N18 · Client wrappers, server fillings

```jsx
// Panel.jsx  ('use client')
export default function Panel({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {open && children}
    </div>
  );
}

// page.jsx  (server)
<Panel><BigServerContent /></Panel>
```

- A client component **cannot import** a server component: importing drags it across the boundary into client code
- It **can render** server content passed in as `children`: the server renders it first and hands over the finished result
- Small interactive shells (panels, tabs, modals) can wrap large server-only content this way

### N19 · Props crossing the boundary must be plain data **[NEW]**

- Server → client props must be **serializable**: strings, numbers, booleans, arrays, plain objects
- **Not** allowed: functions (except Server Actions), class instances
- Never pass secret values as props: they would be sent to the browser
- Optional guard: `import 'server-only'` in a file makes the build fail if a client component imports it

### N20 · Reading framework errors

Framework errors name the rule you broke. Read them in three parts:

1. **What broke:** e.g. a component needs a React hook
2. **Where:** the component name tells you which file to open
3. **The rule and the fix:** "hooks only work in client components: add `"use client"` to the top of the file"

**Chapter in 30 seconds**
- Server = default, async, no JavaScript shipped, no interactivity
- Client = `'use client'` first line, needed for hooks/handlers/browser APIs
- Keep client components small and at the leaves; pass server content as `children`

---

## Chapter 4: Data fetching, caching & rendering modes

*The data arrives with the page: no empty first render, no loading flag.*

### N21 · Server components can be async

```jsx
export default async function Page() {
  const res = await fetch('https://api.example.com/dishes');
  if (!res.ok) throw new Error('Failed to load dishes');   // triggers error.jsx
  const dishes = await res.json();
  return <h1>{dishes.length} dishes</h1>;
}
```

- The data arrives with the page: no empty first render, no `useEffect`, no loading flag
- **Only server components may be `async`**, never a `'use client'` file
- The data must come from somewhere the server can reach: a database, a file, a module like `lib/data.js`
- **[NEW]** Always check `res.ok`: `fetch` does **not** throw on a 404 or 500

### N22 · Independent loads run together

```jsx
const [dishes, drinks] = await Promise.all([
  getDishes(),
  getDrinks(),
]);
```

- Sequential `await`s **serialize** the work: the second load only starts after the first finishes
- Calling without `await` starts the work and returns a promise immediately
- If one load needs the other's result, it must stay sequential

### N23 · Caching & freshness **[NEW]**

```jsx
fetch(url);                                   // Next 15: not cached by default
fetch(url, { cache: 'force-cache' });         // cache it
fetch(url, { next: { revalidate: 60 } });     // refresh at most every 60 seconds
fetch(url, { cache: 'no-store' });            // always fresh
```

- The question to ask every time: **"how fresh must this data be?"**
- After a mutation, purge cached data on demand with `revalidatePath('/menu')` or `revalidateTag('dishes')`
- Caching defaults **changed between Next 14 and 15**. If behaviour surprises you, read the caching docs for your installed version

### N24 · Static vs dynamic rendering **[NEW]**

| | Static | Dynamic |
|---|---|---|
| Built | once, at `npm run build` | on every request |
| Speed | fastest | slower |
| Use for | marketing pages, docs, blog posts | per-user or always-fresh pages |
| Becomes this when | no request-specific data used | you read `searchParams`, `cookies()`, `headers()`, or use uncached data |

```jsx
// app/menu/[slug]/page.jsx: pre-build these pages at build time
export async function generateStaticParams() {
  return [{ slug: 'pizza' }, { slug: 'pasta' }];
}
```

- `npm run build` prints each route: `○` = static, `ƒ` = dynamic. Check it
- Other slugs not listed are rendered on demand

### N25 · Environment variables **[NEW]**

```bash
# .env.local   (never commit this file)
DATABASE_URL=postgres://...         # server only
NEXT_PUBLIC_SITE_NAME=My Site       # also sent to the browser
```

```jsx
process.env.DATABASE_URL            // works in server code only
process.env.NEXT_PUBLIC_SITE_NAME   // works everywhere
```

- Only variables prefixed `NEXT_PUBLIC_` are exposed to the browser (and are baked in at build time)
- Restart `npm run dev` after editing `.env.local`

**Chapter in 30 seconds**
- `async` page + `await` = data on arrival; `Promise.all` for independent loads
- Decide freshness: cached, timed (`revalidate`), or `no-store`
- Static = built once; dynamic = per request

---

## Chapter 5: Loading, errors & 404s

*Every route can have a loading state, an error state, and a not-found state.*

### N26 · `loading.jsx` is the page's loading UI

```jsx
// app/menu/loading.jsx
export default function Loading() {
  return <p>Loading menu...</p>;
}
```

- An ordinary component with a default export and **no props**: you never import or render it yourself
- Shown the moment you navigate; swapped for the real page when its `await`s finish
- Covers the page beside it and everything nested below, until a deeper `loading.jsx` takes over
- The surrounding **layout never blinks**

### N27 · `Suspense`: stream the slow part **[NEW]**

```jsx
import { Suspense } from 'react';

<h1>Dish</h1>
<Suspense fallback={<p>Loading reviews...</p>}>
  <Reviews />     {/* async server component */}
</Suspense>
```

- `loading.jsx` wraps the **whole page**; `<Suspense>` wraps **just one section**
- The fast parts appear immediately; the slow part **streams in** later
- Several independent slow sections? One `<Suspense>` each

### N28 · `error.jsx` catches whatever the page throws

```jsx
// app/menu/error.jsx
'use client';

export default function Error({ error, reset }) {
  return (
    <div>
      <p>Something went wrong.</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

- It **must be a client component**: its retry button needs `onClick`
- It receives `{ error, reset }`: the thrown `Error`, and a function that re-renders the failed section
- Like the other special files, it covers its own folder and everything nested below it
- **[NEW]** It does **not** catch errors thrown by the layout in the same folder (use the parent's `error.jsx`, or `global-error.jsx` for the root)

### N29 · 404s have two halves

```jsx
import { notFound } from 'next/navigation';

export default async function Dish({ params }) {
  const { slug } = await params;
  if (!dishes.includes(slug)) {
    notFound();           // stops the render right here
  }
  // ...
}
```

- `app/not-found.jsx`: **the screen**; covers every URL that matches nothing
- `notFound()` from `next/navigation`: **the trigger**, for URLs that match but whose data doesn't exist
- Calling it stops the render: guard at the top, no `return` needed

**Chapter in 30 seconds**
- `loading.jsx` = automatic Suspense for the page; `<Suspense>` = for one section
- `error.jsx` = client component with `{ error, reset }`
- `not-found.jsx` is the screen; `notFound()` is the trigger

---

## Chapter 6: Mutations: Server Actions & forms

*Change data without writing an API: hand the form a function.*

### N30 · A Server Action = a mutation without an API

```jsx
// app/actions.js
'use server';

export async function addItem(formData) {
  saveItem(formData.get('text'));
}
```

- `'use server'` must be the file's **first line**: every export runs on the server
- The function body never reaches the browser, so secrets are safe inside it
- No URL, no `fetch`: `<form action={addItem}>` is the wiring

> **Security (important):** every Server Action is a **public POST endpoint**. Anyone can call it. Always **validate the input** and **check the user is allowed** to do this, inside the action.

### N31 · Hand the form a function

```jsx
<form action={addItem}>
  <input name="text" />
  <button type="submit">Add</button>
</form>
```

- On submit React stops the reload, builds a `FormData` from the named fields, and calls your action with it
- No `onSubmit`, no `preventDefault()`, no state
- The page stays a Server Component: an action is data being passed, not an event handler
- Inputs are **uncontrolled**: the `name` attribute is how the action finds values

### N32 · `FormData` is one method

```jsx
const text  = formData.get('text');
const price = Number(formData.get('price'));
const all   = Object.fromEntries(formData);   // every field as an object
```

- The key is the input's **`name` attribute**, not its `id`, not its label
- No `name` → the field is skipped and `get()` returns `null`, with no error
- Values are always **strings**: wrap in `Number(...)` when you need a number

### N33 · Saved, but the screen is stale? Revalidate **[UPDATED]**

```jsx
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function addTask(formData) {
  'use server';
  saveTask(formData.get('title'));
  revalidatePath('/');       // re-render this route with fresh data
  // redirect('/thanks');    // OR move on to another page
}
```

- `revalidatePath` throws away the cached route and re-renders it **on the server**: **no full page reload**, and client state kept in layouts survives
- The argument is the route as it appears in the URL: the wrong path leaves the screen stale
- `redirect('/somewhere')` moves on instead of staying
- **[NEW]** `redirect()` works by throwing, so **don't call it inside `try/catch`** (the `catch` would swallow it)
- **[NEW]** `revalidateTag('dishes')` purges by tag instead of by path

### N34 · Pending state & returned errors **[NEW]**

```jsx
'use client';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>;
}

<form action={addItem}>
  <input name="text" />
  <SubmitButton />
</form>
```

- `useFormStatus` must be called from a component rendered **inside** the `<form>`, not in the same component that renders the form
- To show validation errors, use `useActionState`:

```jsx
'use client';
import { useActionState } from 'react';

const [state, formAction, isPending] = useActionState(addItem, { error: null });

// the action's signature gains a first argument:
// export async function addItem(prevState, formData) { ... return { error: 'Required' } }
```

**Chapter in 30 seconds**
- `'use server'` first line; `<form action={fn}>`; read with `formData.get('name')`
- After a save: `revalidatePath(...)` or `redirect(...)`
- Server Actions are public: validate and authorize inside

---

## Chapter 7: API routes, metadata, images & what's next

### N35 · Route handlers: an endpoint is a folder with `route.js`

```jsx
// app/api/dishes/route.js  ->  /api/dishes
export async function GET() {
  return Response.json(dishes);
}

export async function POST(request) {
  const body = await request.json();
  return Response.json({ ok: true }, { status: 201 });
}
```

- Export functions named after HTTP methods: `GET`, `POST`, `PUT`, `DELETE`
- Return a `Response`, not JSX: `route.js` is not a component
- A folder holds `page.jsx` **or** `route.js`, never both
- **If a server component can read the data while rendering, skip the endpoint entirely**
- **[NEW]** Use endpoints for outside callers: webhooks, a mobile app, other websites

### N36 · Metadata writes the `<head>` for you

```jsx
export const metadata = {
  title: 'Our Menu',
};

// OR, when the title depends on the URL:
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: DISHES[slug].name };
}
```

- Must be named exactly `metadata`, exported from a page or layout. Never write `<title>` tags by hand
- It **merges down the tree**: the layout sets defaults, a page overrides them; pages with no export inherit
- `generateMetadata` gets the same `params` as the page and returns the same shape. Use **one or the other** per file, never both
- A layout template wraps each page's title automatically: `{ default: 'Site', template: '%s | Site' }`

### N37 · Images and fonts **[NEW]**

```jsx
import Image from 'next/image';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

<body className={inter.className}>
  <Image src="/hero.jpg" alt="Our dining room" width={800} height={400} />
</body>
```

- `Image` resizes, compresses, and lazy-loads. Always provide `alt`, and `width`+`height` (or `fill`)
- Files in `public/` are referenced from `/` (`/hero.jpg`, **not** `/public/hero.jpg`)
- Remote images must be allowed in `next.config.js`
- `next/font` self-hosts the font: no layout shift, no extra request to Google

### N38 · Middleware & what's next **[NEW]**

- **Middleware** (`middleware.js` at the project root) runs *before* a request finishes: redirects, auth gates, rewrites. (Newest versions rename this file convention, so check the docs for yours)
- Not covered here but you will need: **authentication** (Auth.js, Clerk), a **database** (Prisma or Drizzle), **deployment** (Vercel), **TypeScript**, **Tailwind**

**Chapter in 30 seconds**
- `route.js` for external callers; server components for your own pages
- `metadata` / `generateMetadata` for the head; one per file
- `next/image` and `next/font` for performance for free

---

# PART 3: REVISION

## A · React cheat sheet

| I want to... | Write |
|---|---|
| show a variable | `{name}` |
| make a component | `function Card({ title }) { return <div>{title}</div>; }` |
| remember a value | `const [n, setN] = useState(0)` |
| update from old value | `setN(n => n + 1)` |
| update array (add / remove / edit) | `[...list, x]` · `list.filter(...)` · `list.map(...)` |
| update object | `{ ...obj, key: value }` |
| show or hide | `cond && <X />` or `cond ? <A /> : <B />` |
| repeat | `items.map(i => <Row key={i.id} {...i} />)` |
| subset | `items.filter(...).map(...)` |
| controlled input | `<input value={v} onChange={e => setV(e.target.value)} />` |
| click | `onClick={() => doThing(id)}` |
| submit form | `onSubmit={e => { e.preventDefault(); ... }}` |
| run code after render | `useEffect(() => { ... return cleanup; }, [deps])` |
| keep a value without re-render | `const r = useRef(null)` |
| share state between siblings | lift state to the parent; pass value + setter down |

| Hook | Use for | Triggers re-render? |
|---|---|---|
| `useState` | values that change what's on screen | yes |
| `useRef` | DOM nodes, timer ids, previous values | **no** |
| `useEffect` | syncing with the outside world | no (but effects can set state) |
| `useContext` | reading shared values without drilling | when the value changes |
| `useReducer` | complex state with many actions | yes |

## B · Next.js file & concept cheat sheet

| Thing | Rule |
|---|---|
| `app/x/page.jsx` | URL `/x` (default export component) |
| `app/x/layout.jsx` | wraps `/x` and below; renders `{children}` |
| `app/x/[slug]/page.jsx` | `const { slug } = await params` |
| `app/x/loading.jsx` | automatic loading UI |
| `app/x/error.jsx` | `'use client'`; `{ error, reset }` |
| `app/not-found.jsx` / `notFound()` | screen / trigger |
| `app/api/x/route.js` | `export async function GET()` |
| `'use client'` | first line; needed for hooks, handlers, browser APIs |
| `'use server'` | first line; the file's exports are Server Actions |
| `searchParams` / `params` | Promises: `await` them (server) |
| `fetch(url, { next: { revalidate: 60 } })` | refresh at most every 60 s |
| `revalidatePath('/x')` | refresh a route after a mutation |
| `redirect('/x')` | move on (not inside `try/catch`) |
| `NEXT_PUBLIC_` | env var visible in the browser |

**Server or Client? Decision flow**

```text
Does it use useState / useEffect / onClick / onChange / window / localStorage?
   ├── YES → Client component ('use client'), as SMALL as possible
   └── NO  → Server component (default). It may be async and read data directly.
```

## C · Error lookup: message → cause → fix

| What you see | Usual cause | Fix |
|---|---|---|
| *Too many re-renders* | setter called during render: `onClick={setX(1)}` | `onClick={() => setX(1)}` |
| *Each child in a list should have a unique "key"* | missing `key` in `map` | `key={item.id}` |
| *Adjacent JSX elements must be wrapped* | two roots | wrap in `<>...</>` |
| *Objects are not valid as a React child* | rendering an object `{user}` | render a field: `{user.name}` |
| A `0` appears on screen | `{count && <X />}` | `{count > 0 && <X />}` |
| UI doesn't update after `push` / edit | mutated state | copy: `[...list, x]`, `{ ...obj }` |
| Input won't accept typing | `value` without `onChange` | add `onChange` |
| *React Hook is called conditionally* / *Invalid hook call* | hook inside `if`/loop/nested function, or outside a component | move hook to the top level |
| Component never runs / shows nothing | lowercase component name | capitalize: `<Card />` |
| Effect loops forever | `setState` in effect without proper deps | fix the dependency array |
| *Hydration failed* | server HTML ≠ client HTML (`Date.now()`, `Math.random()`, `window` checks during render) | compute such values in `useEffect` |
| *This React Hook only works in a Client Component* | hook in a server component | add `'use client'` (first line) to that file |
| *Event handlers cannot be passed to Client Component props* | `onClick` in a server component | extract a small client component |
| `'use client'` seems ignored | not the first line | move it to line 1 |
| `slug` is `undefined` / warning about `params` | forgot `await params` | `const { slug } = await params` |
| `formData.get('x')` is `null` | input has no `name` | add `name="x"` |
| Saved, but page shows old data | no revalidation | `revalidatePath('/path')` |
| New folder gives 404 | no `page.jsx` (or not default export) | add `page.jsx` with `export default` |
| `redirect()` seems to do nothing | called inside `try/catch` | call it outside the `try` |

## D · Self-test quiz (cover the right column)

| Question | Answer |
|---|---|
| What is a component? | A function that returns JSX; name starts with a capital letter. |
| Why can't you write `if` inside JSX braces? | Braces accept expressions only; use a ternary, `&&`, or `map`. |
| `class` vs `className`? Why? | JSX uses `className` because `class` is reserved in JavaScript. |
| Why does JSX need one root element? | A function returns one value; use a `<div>` or Fragment `<>`. |
| `count="5"` vs `count={5}`? | A string vs a number. |
| What are `children`? | Whatever is nested between a component's tags; received as a prop. |
| Can a child modify its props? | No, props are read-only. The parent passes a function to request changes. |
| What does `useState(0)` return? | `[currentValue, setter]`, starting at `0`. |
| Why doesn't `count = 5` work? | React isn't told, so no re-render. Use the setter. |
| Why does `onClick={setN(n+1)}` crash? | It runs during render and causes endless re-renders. Pass an arrow function. |
| Why does `setN(n+1)` ×3 add only 1? | `n` is a snapshot in that render. Use `setN(prev => prev + 1)`. |
| Why must you not `push` into state? | Same reference = no re-render. Create a new array. |
| What makes an input "controlled"? | `value={state}` + `onChange` that updates the state. |
| When should you not store something in state? | When it can be computed from existing state or props. |
| Why does `{0 && <X />}` show `0`? | `0` is a renderable value. Use a boolean condition: `n > 0 &&`. |
| What is a key for? | Identity across renders, so React can match, move, and reuse items. |
| When is an index key acceptable? | A static list that is never reordered, filtered, or edited. |
| Filter then map: what does each do? | `filter` keeps matching items; `map` turns survivors into elements. |
| When do two components need "lifting state up"? | When both need the same data: put state in the nearest common parent. |
| Dependency array `[]` means? | The effect runs once, after the first render. |
| Why return a function from `useEffect`? | Cleanup: stop timers, remove listeners, etc. |
| `useRef` vs `useState`? | Ref: no re-render when changed. State: re-renders. |
| Rules of hooks? | Top level only; same order every render; only in components or custom hooks. |
| Server component: what can't it do? | State, effects, event handlers, browser APIs. |
| What does `'use client'` affect? | The whole file and everything it imports. Must be line 1. |
| Where should `'use client'` go? | On small leaf components, not on whole pages. |
| Can a client component import a server component? | No; but it can render one passed in as `children`. |
| Why is `params` awaited? | In Next 15 it is a Promise. |
| What makes a folder a route? | A `page.jsx` inside it. |
| `Link` vs `<a>`? | `Link`: no reload, state kept. `<a>`: full reload, for external sites. |
| What does `loading.jsx` do? | Shows instantly while the page's data loads; layout stays. |
| Why is `error.jsx` a client component? | Its retry button needs `onClick`. |
| `not-found.jsx` vs `notFound()`? | The screen vs the trigger. |
| What is a Server Action? | A `'use server'` function a form calls directly, with no API route. |
| Why are Server Actions risky? | They are public POST endpoints: validate and authorize inside. |
| Why is `formData.get('x')` null? | The input has no `name="x"`. |
| After saving data, how do you refresh the page? | `revalidatePath('/path')` (or `redirect`). |
| Static vs dynamic rendering? | Built once at build time vs built per request. |
| How do `Promise.all` loads help? | They run independent requests in parallel instead of one after another. |
| Env var visible in the browser? | Only if prefixed `NEXT_PUBLIC_`. |

## E · Practice projects (do these in order)

1. **Counter + toggle:** `useState`, events, boolean state
2. **Todo list:** arrays in state, `map` + keys, `filter` (all / done / active), controlled input, immutable updates
3. **Form with validation:** multi-field state, `onSubmit`, error messages with `&&`
4. **Data list with search:** client `useEffect` fetch, loading / error / empty states (early returns), lifted search state
5. **Menu website in Next.js:** routes, `[slug]` pages, nested layout with `usePathname` nav, `loading.jsx`, `error.jsx`, `not-found.jsx`, `generateMetadata`
6. **Guestbook:** Server Action + `<form action>` + `revalidatePath` + pending button
7. **Add a database and login** (Prisma/Drizzle + Auth.js) and deploy it

## F · What to learn after this

TypeScript · Tailwind CSS · a database ORM (Prisma / Drizzle) · authentication (Auth.js / Clerk) · SWR or TanStack Query for client data · `useReducer` + context for bigger client state · testing (Vitest / Playwright) · accessibility basics · deploying on Vercel
