This example shows how to use **`useReducer`** in React to manage multiple form fields (name, password, email, city, address) using a **single state object** instead of creating many `useState` variables.

Let's understand it step by step.

---

# 1. Importing useReducer

```javascript
import { useReducer } from "react";
```

`useReducer` is a React Hook.

It is used when:

* you have many related state values
* state updates become more complex
* multiple actions change the state

Instead of writing:

```javascript
const [name, setName] = useState("");
const [password, setPassword] = useState("");
const [email, setEmail] = useState("");
const [city, setCity] = useState("");
const [address, setAddress] = useState("");
```

You can keep everything inside one object using `useReducer`.

---

# 2. Initial State

```javascript
const emptyData = {
  name:'',
  password:'',
  email:'',
  city:'',
  address:''
}
```

This is called the **initial state**.

It is simply an object containing all the default values.

Initially,

```javascript
{
  name:"",
  password:"",
  email:"",
  city:"",
  address:""
}
```

Imagine this as a box.

```
state

---------------------
name      ""
password  ""
email     ""
city      ""
address   ""
---------------------
```

---

# 3. Reducer Function

```javascript
const reducer = (data, action) => {
    return {
        ...data,
        [action.type]: action.val
    }
}
```

This is the most important part.

A reducer always receives two things.

### First parameter

```javascript
data
```

This is the **current state**.

Example

```javascript
{
  name:"John",
  password:"",
  email:"",
  city:"",
  address:""
}
```

---

### Second parameter

```javascript
action
```

This tells React **what should change**.

For example

```javascript
dispatch({
    type:"name",
    val:"Rahul"
})
```

The action becomes

```javascript
{
   type:"name",
   val:"Rahul"
}
```

---

### Inside reducer

```javascript
return {
   ...data,
   [action.type]: action.val
}
```

Let's understand each part.

---

## Spread Operator

```javascript
...data
```

Copies everything from the current state.

Suppose current state is

```javascript
{
 name:"John",
 password:"123",
 email:"",
 city:"",
 address:""
}
```

`...data` copies all of it.

---

## Dynamic Property

```javascript
[action.type]
```

If

```javascript
action.type = "email"
```

then

```javascript
[action.type]
```

becomes

```javascript
email
```

So

```javascript
[action.type]: action.val
```

becomes

```javascript
email: "abc@gmail.com"
```

---

Suppose

Current state

```javascript
{
 name:"John",
 password:"",
 email:"",
 city:"",
 address:""
}
```

Action

```javascript
{
 type:"city",
 val:"Delhi"
}
```

Reducer returns

```javascript
{
 name:"John",
 password:"",
 email:"",
 city:"Delhi",
 address:""
}
```

Only the city changed.

Everything else stayed the same.

---

# 4. Using useReducer

```javascript
const [state, dispatch] = useReducer(reducer, emptyData)
```

`useReducer` returns two things.

## state

Contains all the current values.

Example

```javascript
{
 name:"John",
 password:"123",
 email:"abc@gmail.com",
 city:"Delhi",
 address:"India"
}
```

---

## dispatch

Used to send an action to the reducer.

Example

```javascript
dispatch({
 type:"name",
 val:"Rahul"
})
```

This tells React

> "Go to the reducer and update the name."

---

# 5. Console

```javascript
console.log(state);
```

Every time you type something,

React updates the state.

The updated object is printed in the console.

Example

```
{
name:"Rahul",
password:"",
email:"",
city:"",
address:""
}
```

---

# 6. First Input

```javascript
<input
onChange={(event)=>
dispatch({
    val:event.target.value,
    type:'name'
})
}
type="text"
placeholder="Enter Name"
/>
```

Suppose you type

```
A
```

then

```javascript
event.target.value
```

is

```javascript
"A"
```

Dispatch becomes

```javascript
dispatch({
 type:"name",
 val:"A"
})
```

Reducer receives

```javascript
data
```

and

```javascript
action = {
 type:"name",
 val:"A"
}
```

Reducer returns

```javascript
{
 name:"A",
 password:"",
 email:"",
 city:"",
 address:""
}
```

---

Then you type

```
Alex
```

Reducer returns

```javascript
{
 name:"Alex",
 password:"",
 email:"",
 city:"",
 address:""
}
```

---

# 7. Password Input

```javascript
dispatch({
 type:"password",
 val:event.target.value
})
```

Suppose you type

```
12345
```

Reducer returns

```javascript
{
 name:"Alex",
 password:"12345",
 email:"",
 city:"",
 address:""
}
```

Only password changes.

---

# 8. Email Input

```javascript
dispatch({
 type:"email",
 val:event.target.value
})
```

Suppose you type

```
abc@gmail.com
```

State becomes

```javascript
{
 name:"Alex",
 password:"12345",
 email:"abc@gmail.com",
 city:"",
 address:""
}
```

---

# 9. City Input

```javascript
dispatch({
 type:"city",
 val:event.target.value
})
```

State becomes

```javascript
{
 name:"Alex",
 password:"12345",
 email:"abc@gmail.com",
 city:"Delhi",
 address:""
}
```

---

# 10. Address Input

```javascript
dispatch({
 type:"address",
 val:event.target.value
})
```

State becomes

```javascript
{
 name:"Alex",
 password:"12345",
 email:"abc@gmail.com",
 city:"Delhi",
 address:"India"
}
```

---

# 11. Displaying Values

```javascript
<ul>
    <li>Name:{state.name}</li>
    <li>Password:{state.password}</li>
    <li>Email:{state.email}</li>
    <li>City:{state.city}</li>
    <li>Address:{state.address}</li>
</ul>
```

Whenever state changes,

React automatically updates the UI.

If state is

```javascript
{
 name:"Alex",
 password:"12345",
 email:"abc@gmail.com",
 city:"Delhi",
 address:"India"
}
```

The page shows

```
Name : Alex

Password : 12345

Email : abc@gmail.com

City : Delhi

Address : India
```

No page refresh is needed.

---

# 12. Button

```javascript
<button onClick={() => console.log(state)}>
Add Details
</button>
```

When clicked,

the entire state object is printed.

Example

```javascript
{
 name:"Alex",
 password:"12345",
 email:"abc@gmail.com",
 city:"Delhi",
 address:"India"
}
```

---

# Flow of the Program

```
User types in input
        │
        ▼
onChange event runs
        │
        ▼
dispatch({
 type:"name",
 val:"Alex"
})
        │
        ▼
Reducer receives action
        │
        ▼
Creates new state
        │
        ▼
React updates state
        │
        ▼
Component re-renders
        │
        ▼
Updated values appear on screen
```

---

# Why `[action.type]` Is Useful

Without it, you would need separate logic for each field:

```javascript
if(action.type === "name"){
   return {...data, name: action.val}
}

if(action.type === "password"){
   return {...data, password: action.val}
}

if(action.type === "email"){
   return {...data, email: action.val}
}
```

With a dynamic property:

```javascript
return {
   ...data,
   [action.type]: action.val
}
```

the same reducer works for **any field**, making the code shorter, cleaner, and easier to maintain.

---

## Summary

* **`emptyData`** stores the initial values of all form fields.
* **`useReducer(reducer, emptyData)`** creates a single state object and a `dispatch` function.
* **`dispatch(action)`** sends an action describing what changed.
* The **reducer** receives the current state and the action, then returns a **new state object**.
* **`...data`** copies all existing fields so they are not lost.
* **`[action.type]`** dynamically chooses which property to update (`name`, `email`, `city`, etc.).
* React updates the state and automatically re-renders the component, so the latest values appear both in the list and in the console.
