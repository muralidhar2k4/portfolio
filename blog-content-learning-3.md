# React Hooks Explained Simply: useState and useEffect for Beginners

*How I finally understood React Hooks after weeks of confusion*

---

When I first started learning React, I was confused by hooks. `useState`, `useEffect`, `useCallback`—they all sounded complicated. But after using them in real projects like Workstat and LivinAds, I realized they're actually pretty simple.

Let me explain the two most important hooks in a way that would have helped me when I was starting out.

## useState: Making Things Change

`useState` is how you make things change in React. It's that simple.

**The problem it solves:**
In regular JavaScript, if you want to change a variable, you just do:
```javascript
let count = 0;
count = 1; // Changed!
```

But in React, changing a variable doesn't update what users see on screen. You need `useState`.

**Simple example:**
```javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
```

**Breaking it down:**
- `useState(0)` creates a state variable starting at 0
- `count` is the current value
- `setCount` is the function to change it
- When you call `setCount`, React automatically updates the screen

**Real example from my work:**
When building the LivinAds website, I needed a contact form. Here's how I used `useState`:

```javascript
function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  return (
    <form>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Your name"
      />
      <input 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Your email"
      />
      <textarea 
        value={message} 
        onChange={(e) => setMessage(e.target.value)} 
        placeholder="Your message"
      />
    </form>
  );
}
```

Every time the user types, `setName`, `setEmail`, or `setMessage` updates the state, and React shows the new value instantly.

## useEffect: Doing Things at the Right Time

`useEffect` lets you do something when your component loads or when something changes.

**The problem it solves:**
Sometimes you need to:
- Fetch data when a page loads
- Update something when a value changes
- Clean up when a component disappears

That's what `useEffect` is for.

**Simple example:**
```javascript
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // This runs when the component loads
    fetch(`/api/users/${userId}`)
      .then(response => response.json())
      .then(data => setUser(data));
  }, [userId]); // Run again if userId changes
  
  if (!user) return <p>Loading...</p>;
  
  return <div>{user.name}</div>;
}
```

**Breaking it down:**
- `useEffect` takes a function that runs at specific times
- The second parameter `[userId]` means "run this when userId changes"
- If you use `[]` (empty array), it runs only once when the component loads
- If you don't provide the second parameter, it runs after every render (usually not what you want!)

**Real example from my work:**
When building Workstat, I needed to fetch employee data when the page loaded:

```javascript
function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Fetch data when component loads
    async function fetchEmployees() {
      try {
        const response = await fetch('/api/employees');
        const data = await response.json();
        setEmployees(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching employees:', error);
        setLoading(false);
      }
    }
    
    fetchEmployees();
  }, []); // Empty array = run only once
  
  if (loading) return <div>Loading employees...</div>;
  
  return (
    <div>
      {employees.map(employee => (
        <div key={employee.id}>{employee.name}</div>
      ))}
    </div>
  );
}
```

## Common Mistakes (And How to Avoid Them)

### Mistake 1: Forgetting the Dependency Array

```javascript
// Bad: Runs after every render (can cause infinite loops!)
useEffect(() => {
  fetchData();
});

// Good: Runs only once when component loads
useEffect(() => {
  fetchData();
}, []);
```

### Mistake 2: Not Including Dependencies

```javascript
// Bad: Missing 'userId' in dependency array
useEffect(() => {
  fetchUser(userId);
}, []); // Should include userId!

// Good: Includes all dependencies
useEffect(() => {
  fetchUser(userId);
}, [userId]);
```

### Mistake 3: Updating State Directly

```javascript
// Bad: This won't update the screen!
const [count, setCount] = useState(0);
count = count + 1;

// Good: Use the setter function
const [count, setCount] = useState(0);
setCount(count + 1);
```

## When to Use Each Hook

**Use `useState` when:**
- You need to store data that can change
- User input (forms, buttons, etc.)
- Toggle states (show/hide, on/off)
- Any value that affects what's displayed

**Use `useEffect` when:**
- You need to fetch data when a component loads
- You need to do something when a value changes
- You need to set up subscriptions or timers
- You need to clean up when a component disappears

## A Practical Example: Building a Search Feature

Let me show you how I'd build a simple search feature using both hooks:

```javascript
function SearchUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Fetch users when search term changes
  useEffect(() => {
    if (searchTerm.length < 2) {
      setUsers([]);
      return;
    }
    
    setLoading(true);
    
    // Wait a bit before searching (debounce)
    const timer = setTimeout(() => {
      fetch(`/api/users?search=${searchTerm}`)
        .then(response => response.json())
        .then(data => {
          setUsers(data);
          setLoading(false);
        });
    }, 300);
    
    // Cleanup: cancel the timer if search term changes
    return () => clearTimeout(timer);
  }, [searchTerm]);
  
  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search users..."
      />
      
      {loading && <p>Searching...</p>}
      
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

**What's happening:**
1. User types in the search box
2. `setSearchTerm` updates the state
3. `useEffect` sees the change and fetches new results
4. Results are stored with `setUsers`
5. React automatically shows the new results

## The Key Takeaway

Hooks aren't magic—they're just tools that help you:
- **useState**: Store and update data
- **useEffect**: Do things at the right time

Start with these two. Master them. Then learn other hooks (`useCallback`, `useMemo`, etc.) when you actually need them.

## Practice Exercise

Try building this: A simple counter that also logs to the console every time it changes.

**Hint:**
- Use `useState` for the counter
- Use `useEffect` to log when it changes

Once you can do that, you understand the basics of React Hooks!

---

*What React concepts confused you when starting out? Share your experiences—we're all learning together!*

**About the Author**: Muralidhar Reddy Aasireddy is a Junior Developer at NextPage Technologies, always happy to explain concepts in simple terms. Connect with him on [GitHub](https://github.com/muralidhar2k4) or [LinkedIn](https://www.linkedin.com/in/muralidhar-reddy-aasireddy/).

