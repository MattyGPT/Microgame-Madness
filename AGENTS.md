# Local preview

Use http://localhost:8777/ for the user-facing local preview. After website changes, rebuild with `python3 scripts/build_web.py` and ensure port 8777 serves this workspace's `dist` directory. Keep automated test ports separate.

Start the preview with `npm run preview`. It runs the build with this workspace's public backend configuration and serves the local News creator desk. A plain static server with the tracked empty configuration disconnects News, rankings, and accounts.
