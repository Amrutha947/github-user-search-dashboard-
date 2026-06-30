# GitHub Pulse - GitHub User Search Dashboard

GitHub Pulse is a premium, modern React application that allows users to search for any GitHub username and instantly view public profile metrics, bio data, and a list of their top public repositories sorted by star count. The app features a highly polished user interface with fluid dark mode toggling, state caching (via session/local storage, if relevant), responsive layout styling, and validation handling.

## Features

- **User Search**: Search by any username with input validation (blank prevention).
- **Profile Display**: Displays avatar, name, username, bio, location, followers, following, and repo counts.
- **Top Repositories**: Dynamically loads and displays public repositories, sorted by highest stars.
- **Load More Pagination**: Shows the top 5 repos by default, with a "Load More" action to inspect remaining repos.
- **Dark Mode Theme**: Smooth styling transition with preference persistence (remembers selection on page reload).
- **Error Handling**: Gracefully reports rate limits (403), missing users (404), and general network connection drops.
- **Responsive Fluid Layout**: Mobile-first design looking stunning on devices, tablets, and wide desktop screens.

## Project Structure

```text
github-pulse/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header with branding and Dark Mode toggle button
│   │   ├── SearchForm.jsx      # Search bar container with submit and validation
│   │   ├── UserProfile.jsx     # Renders the card containing avatar, bio, location, and stats
│   │   ├── RepositoryCard.jsx  # Individual repo details (stars, language indicator dot, action link)
│   │   ├── RepositoryList.jsx  # Repos grid, sorting logic, and "Load More" controls
│   │   ├── ErrorMessage.jsx    # Styled alert box for error feedback
│   │   └── Loader.jsx          # Dynamic spinner layout
│   ├── App.jsx                 # Main orchestrator, states, and fetching flows
│   ├── App.css                 # CSS styles for custom modules
│   ├── index.css               # Theme styling tokens, base setup, resets, and variables
│   └── main.jsx                # Entrypoint
├── package.json
└── README.md
```

## Getting Started in VS Code

To run this application locally on your computer using VS Code, follow these quick steps:

### 1. Open the Project Folder
Open VS Code, then go to **File** > **Open Folder...** and select the folder:
`C:\Users\amrutha\.gemini\antigravity\scratch\github-pulse`

### 2. Open VS Code Terminal
Press **Ctrl + `** (or go to **Terminal** > **New Terminal** in the top menu).

### 3. Install Project Dependencies
Run the following command to download and install all standard node dependencies:
```bash
npm install
```

### 4. Start the Local Development Server
Execute the command below to start Vite's super-fast dev server:
```bash
npm run dev
```
Once executed, ctrl-click the URL shown (typically `http://localhost:5173`) to launch the application in your browser.

### 5. Build for Production
If you want to bundle the application for production deployment (e.g. Netlify/Vercel):
```bash
npm run build
```
This output is saved to the `/dist` directory.
