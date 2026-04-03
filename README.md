# IdentityX

IdentityX is a purely local Javascript decision-support system designed to perform complex fuzzy identity matching strictly inside the browser.

## How to Run the Project

Since we removed the backend dependencies, running IdentityX is incredibly simple. All calculation algorithms execute entirely locally in your UI.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Start the Deployment Server
Open your terminal inside the `Manya` project folder (where `package.json` is located) and run the following command to start the Vite development server:
```bash
npm run dev
```

### 3. Open in Browser
Once the server initializes (usually Takes 1-2 seconds), it will display a local link. Open your browser and navigate to:
```url
http://localhost:5173/
```

That's it! Your IdentityX portal is live and ready for comparisons. Any history items you save will persist using local storage automatically.
