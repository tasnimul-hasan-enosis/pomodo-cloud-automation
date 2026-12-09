# Sample Requirement — User Login (example only, delete for real projects)

## 1. Overview
Registered users must sign in to access the application. Two roles exist: **Admin** and **Standard User**.

## 2. Functional requirements
1. The login page shows an email field, a password field and a "Sign in" button.
2. A user with valid credentials is redirected to the dashboard after signing in.
3. Invalid credentials show an error message and the user stays on the login page.
4. The password field must mask the characters typed.
5. After 5 consecutive failed attempts the account is locked for 15 minutes.
6. Admin users see an "Admin" link in the navigation; standard users do not.
7. A signed-in user can sign out from the user menu and is returned to the login page.

## 3. Non-functional
- The login page should load fast.
- The page must be usable on mobile.
