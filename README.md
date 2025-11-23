```markdown
# Web Application Security System Analyzer - Frontend

Dark-mode-first frontend built with React, Vite and TailwindCSS.

Quick start:

1. Requirements
   - Node 18+ and npm

2. Install
   - npm install

3. Environment
   - Copy `.env.example` to `.env` and edit values:
     - VITE_API_URL — your backend base URL (e.g. https://api.example.com). Defaults to `/api` when not set.
     - VITE_USE_MOCK — `true` (default) runs the local demo mock; set to `false` to disable mock behavior and call real backend endpoints.

   Example:
   ```
   VITE_API_URL=https://api.example.com
   VITE_USE_MOCK=false
   ```

   Important: After changing environment variables restart the dev server.

4. Run dev server
   - npm run dev
   - Open http://localhost:5173

5. Build / Preview
   - npm run build
   - npm run preview

Notes:
- The axios instance at `src/utils/api.js` reads `import.meta.env.VITE_API_URL` and `VITE_USE_MOCK`. The mock-layer is only active when `VITE_USE_MOCK` is not set to `false`. To switch to your backend:
  1. Set VITE_API_URL to your API host.
  2. Set VITE_USE_MOCK=false and restart the dev server.
  3. Ensure your backend implements the expected endpoints (auth, targets, scans, settings). See src/utils/api.js for the demo endpoints used while mocking.

- Security:
  - For demo the login stores a token in localStorage. In production, prefer HttpOnly cookies or a secure refresh-token flow.

What's next
- You can now toggle between demo mock data and your real backend by editing `.env`.
- If you want, I can add:
  - A `.env.production` example or script to inject runtime config,
  - WebSocket / SSE client example for RealTimeScan,
  - A simple flag UI inside Settings to toggle mock vs real at runtime.
```