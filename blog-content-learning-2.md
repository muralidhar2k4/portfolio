# How I Learned to Write Clean Code (Without Overthinking It)

*Simple principles that made my code better and my life easier*

---

Six months into my first developer job, I looked at code I'd written just a few weeks earlier and thought: "What was I thinking?" The code worked, but it was messy, hard to understand, and difficult to modify.

That's when I realized: writing code that works is only half the battle. Writing code that's clean, readable, and maintainable is what separates good developers from great ones.

Here are the simple principles I learned that made the biggest difference.

## 1. Use Meaningful Names (Seriously, It Matters)

This seems obvious, but it's the easiest way to make your code better.

**Bad example:**
```javascript
const x = 10;
const data = fetchData();
const temp = processData(data);
```

**Good example:**
```javascript
const maxRetries = 10;
const employeeData = fetchEmployeeData();
const processedEmployees = processEmployeeData(employeeData);
```

**Why it matters:**
- You can understand what the code does without comments
- Other developers (including future you) will thank you
- Debugging becomes easier

When I was building Workstat, I started using names like `employeeActivityData` instead of `data`, and `isUserActive` instead of `flag`. Suddenly, my code became self-documenting.

## 2. Keep Functions Small and Focused

A function should do one thing, and do it well.

**Bad example:**
```javascript
function handleUser(user) {
  // Validate user
  if (!user.email || !user.name) {
    return error;
  }
  // Save to database
  saveToDB(user);
  // Send email
  sendEmail(user.email);
  // Update analytics
  updateAnalytics(user);
  // Log activity
  logActivity(user);
  // Return result
  return success;
}
```

**Good example:**
```javascript
function validateUser(user) {
  return user.email && user.name;
}

function createUser(user) {
  if (!validateUser(user)) {
    throw new Error('Invalid user data');
  }
  saveToDatabase(user);
  notifyUser(user.email);
  trackUserCreation(user);
  return { success: true, user };
}
```

**Why it's better:**
- Each function has a clear purpose
- Easier to test
- Easier to debug
- Easier to reuse

I learned this while building the Suvidha mobile app. Breaking complex functions into smaller ones made everything easier to understand and fix.

## 3. Don't Repeat Yourself (DRY Principle)

If you find yourself writing the same code in multiple places, create a function or component.

**Bad example:**
```javascript
// Same validation code repeated 3 times
if (email && email.includes('@') && email.includes('.')) {
  // do something
}

if (email && email.includes('@') && email.includes('.')) {
  // do something else
}

if (email && email.includes('@') && email.includes('.')) {
  // do another thing
}
```

**Good example:**
```javascript
function isValidEmail(email) {
  return email && email.includes('@') && email.includes('.');
}

if (isValidEmail(email)) {
  // do something
}

if (isValidEmail(email)) {
  // do something else
}
```

**Why it matters:**
- Change the validation logic once, and it updates everywhere
- Less code to maintain
- Fewer bugs

When building LivinAds website, I created reusable components for buttons, forms, and cards. It saved me hours of work and made the codebase much cleaner.

## 4. Add Comments That Explain "Why," Not "What"

Good code explains what it does. Comments should explain why it does it that way.

**Bad example:**
```javascript
// Set x to 5
let x = 5;

// Loop through users
for (let user of users) {
  // Add user to list
  usersList.push(user);
}
```

**Good example:**
```javascript
// Maximum retry attempts for API calls
const MAX_RETRIES = 5;

// Filter active users only (inactive users are archived, not deleted)
const activeUsers = users.filter(user => user.isActive);
```

**Why it's better:**
- The code itself shows what it does
- Comments explain the reasoning behind decisions
- Future developers (including you) understand the context

When I was optimizing PostgreSQL queries for Workstat, I added comments explaining why I used certain indexes or joins. Months later, when I needed to modify the code, those comments saved me hours of research.

## 5. Handle Errors Gracefully

Errors will happen. Plan for them.

**Bad example:**
```javascript
const data = fetchData();
processData(data);
```

**Good example:**
```javascript
try {
  const data = await fetchData();
  if (!data) {
    throw new Error('No data received');
  }
  await processData(data);
} catch (error) {
  console.error('Failed to process data:', error);
  showUserFriendlyError('Something went wrong. Please try again.');
}
```

**Why it matters:**
- Users see helpful messages instead of broken pages
- You can debug issues faster
- Your app feels more reliable

I learned this the hard way when the Suvidha app crashed for users due to network issues. After adding proper error handling, the app became much more stable.

## 6. Format Your Code Consistently

Consistent formatting makes code easier to read.

**Use:**
- Consistent indentation (2 spaces or 4 spaces, but pick one)
- Consistent naming (camelCase for variables, PascalCase for components)
- Consistent file structure

**Tools that help:**
- Prettier (auto-formats your code)
- ESLint (finds and fixes code issues)
- Editor settings (format on save)

I set up Prettier in my projects, and it automatically formats my code. It's one less thing to think about, and my code always looks consistent.

## The Real Secret: Practice, Not Perfection

When I first learned these principles, I tried to apply them to everything at once. That was overwhelming.

**What I learned:**
- Start with one principle
- Apply it to new code first
- Gradually refactor old code
- Don't try to be perfect—just be better than yesterday

**My progression:**
1. **Month 1-2:** Focused on meaningful names
2. **Month 3-4:** Started breaking functions into smaller pieces
3. **Month 5-6:** Began creating reusable components
4. **Month 7+:** All principles became natural

## Simple Rules to Follow

1. **If you can't understand your code in 6 months, simplify it**
2. **If you're copying code, make it a function**
3. **If you need a comment to explain what code does, rewrite the code**
4. **If errors break your app, add error handling**

That's it. These simple rules will make your code better.

## The Bottom Line

Clean code isn't about following every best practice or using the latest patterns. It's about writing code that:
- You can understand later
- Others can understand now
- Is easy to modify
- Works reliably

Start with these simple principles. Master them. Then learn more advanced concepts when you need them.

Remember: Good code is code that works. Great code is code that works and is easy to understand and maintain.

---

*What principles helped you write better code? Share your tips in the comments—I'm always learning!*

**About the Author**: Muralidhar Reddy Aasireddy is a Junior Developer at NextPage Technologies, always learning and improving. Connect with him on [GitHub](https://github.com/muralidhar2k4) or [LinkedIn](https://www.linkedin.com/in/muralidhar-reddy-aasireddy/).

