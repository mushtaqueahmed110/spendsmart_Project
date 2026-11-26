# SpendSmart – Personal Expense Tracker

SpendSmart is a responsive personal finance and expense tracking web application built with React, Vite, Tailwind CSS, React Router, Recharts, and Lucide React. All user profiles, transactions, and settings are stored locally in the browser using `localStorage`, requiring no external database, API keys, or backend server.

> **Educational Security Note:** SpendSmart is designed for offline/browser-only academic Software Construction demonstration. Storing user passwords in browser `localStorage` is not secure for production applications and does not provide cross-device authentication.

---

## Features

- **User Registration & Login**: Full validation, duplicate email prevention, persistent login session across page refreshes, and clean logout.
- **Day & Night Modes**: Clean light mode for daytime and dark mode for nighttime, toggleable from the top header, authentication screens, or Settings.
- **Dashboard**: Real-time summary cards for Total Balance, Total Income, Total Expenses, and Total Transactions, plus recent transactions and a cash flow chart.
- **Add Transaction**: Income and Expense entry form with dynamic categories, positive amount validation, and instant dashboard updates.
- **Transaction History**: Search by description/category, filter by Income/Expense, filter by category, sort by newest/oldest, and delete with confirmation modal.
- **Financial Reports**: Interactive Recharts visualizations for Income vs Expenses, Expense Category Breakdown, and Monthly Spending & Income trends.
- **Settings**: Update display name, switch currency (`PKR`, `USD`, `EUR`, `GBP`), choose Day/Night appearance, and log out.
- **Per-User Data Isolation**: Transactions and preferences are strictly filtered by the currently logged-in user's ID.

---

## 1. How to Install Node.js

1. Visit [https://nodejs.org](https://nodejs.org) and download the **LTS (Long Term Support)** installer for Windows, macOS, or Linux.
2. Run the installer with default options (make sure `npm` is included).
3. Verify installation by opening a terminal or command prompt and running:
   ```bash
   node -v
   npm -v
   ```

---

## 2. How to Open the Project in VS Code

1. Download or clone the project folder to your computer.
2. Open **Visual Studio Code**.
3. Click **File → Open Folder...** and select the `spendsmart` project directory.
4. Open the integrated terminal in VS Code via **Terminal → New Terminal** (or press `` Ctrl + ` ``).

---

## 3. How to Install Dependencies

In the VS Code terminal inside the project root folder, run:

```bash
npm install
```

This installs React, React Router, Recharts, Lucide React, Tailwind CSS, and Vite locally in `node_modules/`. Once installed, the application runs completely offline.

---

## 4. How to Run the Project

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal (for example `http://localhost:3000` or `http://localhost:5173`) in your browser.

---

## 5. How to Test Registration and Login

1. Open the app in your browser; unauthenticated visitors are automatically directed to `/login`.
2. Click **Create an account** to go to `/register`.
3. Register a new account (e.g., Name: `Ayesha Khan`, Email: `ayesha@example.com`, Password: `password123`).
4. Verify validation rules:
   - Try submitting empty fields or a password under 6 characters.
   - Try registering the same email again to confirm duplicate email rejection.
5. Sign in with the registered email and password on `/login`.
6. Refresh the page (`F5`) on `/dashboard` to confirm session persistence.
7. Add income and expense transactions, inspect the Dashboard totals, search/filter/delete in Transactions, and view live charts in Reports.
8. Switch between Day (Light) and Night (Dark) modes using the sun/moon toggle or Settings.
9. Register a second user after clicking **Logout** and confirm the second account starts with its own isolated empty ledger.

---

## 6. How to Build the Application

To generate the production bundle in `dist/`:

```bash
npm run build
```

You can preview the production build locally with:

```bash
npm run preview
```

---

## 7. How to Deploy on Vercel

1. Push your project folder to a GitHub, GitLab, or Bitbucket repository (or use the Vercel CLI).
2. Log in to [https://vercel.com](https://vercel.com) and click **Add New... → Project**.
3. Import your repository. Vercel automatically detects Vite:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. No environment variables are required.
5. Click **Deploy**.
6. The included `vercel.json` file configures SPA fallback rewrites (`/(.*) -> /index.html`), ensuring all client-side routes (`/dashboard`, `/transactions`, `/reports`, `/settings`) work cleanly on browser refresh.
