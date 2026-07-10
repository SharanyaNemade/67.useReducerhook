# `useReducer` Hook in React (Simple Explanation)

The **`useReducer`** hook is a React Hook that helps you **manage state** when your component has **multiple related values** or **complex state logic**.

Think of it like this:

* **`useState`** = Good for simple state (one or two values).
* **`useReducer`** = Better for complex state (many fields, forms, counters, shopping carts, etc.).

---

# What is `useReducer`?

`useReducer` is a hook that stores state and updates it using a special function called a **reducer**.

Instead of updating state directly, you **send an action**, and the reducer decides how the state should change.

### Syntax

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

There are **3 important parts**:

1. **state**

   * Stores all your data.

2. **dispatch**

   * Sends an action to update the state.

3. **reducer**

   * A function that receives the current state and action and returns the new state.

---

# Real-Life Example

Imagine you're filling out a registration form.

The form has:

* Name
* Email
* Age

Instead of creating three different `useState` hooks,

```jsx
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [age, setAge] = useState("");
```

You can store everything in one object using `useReducer`.

---

# Step 1: Define Input Fields

Our form contains:

* Name
* Email
* Age

---

# Step 2: Define Default Values (Initial State)

First, create an object containing the default values.

```jsx
const initialState = {
  name: "",
  email: "",
  age: ""
};
```

This object is called the **initial state**.

It means:

* Name is empty
* Email is empty
* Age is empty

---

# Step 3: Create the Reducer Function

A reducer is a normal JavaScript function.

It receives:

* Current state
* Action

```jsx
function reducer(state, action) {
  switch (action.type) {

    case "SET_NAME":
      return {
        ...state,
        name: action.payload
      };

    case "SET_EMAIL":
      return {
        ...state,
        email: action.payload
      };

    case "SET_AGE":
      return {
        ...state,
        age: action.payload
      };

    default:
      return state;
  }
}
```

---

## What does this reducer do?

Whenever we call:

```jsx
dispatch({
   type: "SET_NAME",
   payload: "John"
});
```

The reducer receives

```jsx
action.type
```

↓

```
SET_NAME
```

So it executes

```jsx
return {
   ...state,
   name: action.payload
}
```

Now the state becomes

```jsx
{
   name: "John",
   email: "",
   age: ""
}
```

---

# Step 4: Define useReducer Hook

Now connect the reducer with React.

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

Here:

```jsx
state
```

contains

```jsx
{
   name: "",
   email: "",
   age: ""
}
```

And

```jsx
dispatch
```

is used to update the state.

---

# Step 5: Create Input Fields

```jsx
<input
    type="text"
    placeholder="Enter Name"
    value={state.name}
    onChange={(e) =>
        dispatch({
            type: "SET_NAME",
            payload: e.target.value
        })
    }
/>

<br /><br />

<input
    type="email"
    placeholder="Enter Email"
    value={state.email}
    onChange={(e) =>
        dispatch({
            type: "SET_EMAIL",
            payload: e.target.value
        })
    }
/>

<br /><br />

<input
    type="number"
    placeholder="Enter Age"
    value={state.age}
    onChange={(e) =>
        dispatch({
            type: "SET_AGE",
            payload: e.target.value
        })
    }
/>
```

---

# Step 6: Display the Data

```jsx
<h3>Name : {state.name}</h3>

<h3>Email : {state.email}</h3>

<h3>Age : {state.age}</h3>
```

---

# Complete Example

```jsx
import React, { useReducer } from "react";

const initialState = {
  name: "",
  email: "",
  age: ""
};

function reducer(state, action) {
  switch (action.type) {

    case "SET_NAME":
      return {
        ...state,
        name: action.payload
      };

    case "SET_EMAIL":
      return {
        ...state,
        email: action.payload
      };

    case "SET_AGE":
      return {
        ...state,
        age: action.payload
      };

    default:
      return state;
  }
}

function App() {

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>

      <h2>useReducer Example</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={state.name}
        onChange={(e) =>
          dispatch({
            type: "SET_NAME",
            payload: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        value={state.email}
        onChange={(e) =>
          dispatch({
            type: "SET_EMAIL",
            payload: e.target.value
          })
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter Age"
        value={state.age}
        onChange={(e) =>
          dispatch({
            type: "SET_AGE",
            payload: e.target.value
          })
        }
      />

      <hr />

      <h3>Name : {state.name}</h3>
      <h3>Email : {state.email}</h3>
      <h3>Age : {state.age}</h3>

    </div>
  );
}

export default App;
```

---

# How It Works (Step by Step)

Suppose you type:

```
Rahul
```

### Initial State

```jsx
{
  name: "",
  email: "",
  age: ""
}
```

↓

The `onChange` event runs:

```jsx
dispatch({
   type: "SET_NAME",
   payload: "Rahul"
});
```

↓

The reducer receives:

```jsx
state = {
  name: "",
  email: "",
  age: ""
}

action = {
   type: "SET_NAME",
   payload: "Rahul"
}
```

↓

Reducer returns:

```jsx
{
   ...state,
   name: "Rahul"
}
```

↓

New state:

```jsx
{
   name: "Rahul",
   email: "",
   age: ""
}
```

↓

React re-renders the component.

↓

The input displays:

```
Rahul
```

---

# Why Use `dispatch()` Instead of Updating State Directly?

With `useState`, you update state directly:

```jsx
setName("Rahul");
```

With `useReducer`, you send an **action**:

```jsx
dispatch({
    type: "SET_NAME",
    payload: "Rahul"
});
```

The reducer decides how to update the state. This keeps all update logic in one place, making larger components easier to understand and maintain.

---

# `useState` vs `useReducer`

| `useState`                 | `useReducer`                             |
| -------------------------- | ---------------------------------------- |
| Simple state               | Complex state                            |
| One or two variables       | Many related variables                   |
| Direct update using setter | Update using `dispatch`                  |
| Easy to learn              | Better for larger applications           |
| Example: Counter           | Example: Forms, Shopping Cart, Todo List |

---

# Key Terms to Remember

| Term              | Meaning                                                           |
| ----------------- | ----------------------------------------------------------------- |
| **State**         | The current data stored by the component                          |
| **Initial State** | The default values when the component first loads                 |
| **Reducer**       | A function that decides how the state should change               |
| **Action**        | An object that describes what update should happen                |
| **type**          | A string that identifies the action (e.g., `"SET_NAME"`)          |
| **payload**       | The data needed to perform the update (e.g., the new input value) |
| **dispatch**      | A function that sends an action to the reducer                    |

## When should you use `useReducer`?

Use `useReducer` when:

* A form has many input fields.
* Multiple state values are related.
* State updates become complex.
* Different actions (add, update, delete, reset) affect the same state.

For simple cases like a single input or a basic counter, `useState` is usually enough. For larger forms and more complex state management, `useReducer` helps organize your update logic in one place.
