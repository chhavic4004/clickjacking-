# Clickjacking Demo — Step 1 (Vulnerable)

This step demonstrates **how clickjacking works** by using an attacker page that overlays a nearly invisible iframe of a victim page.

## How to run
1. Ensure you have Node.js installed.
2. Open a terminal in this folder and run:
   ```bash
   npm install
   npm start
   ```
3. Open the victim site: http://localhost:3000
4. In a separate tab, open the attacker site: http://localhost:4000

## What to observe
- On the **attacker page**, click the green “Spin the Wheel” button.
- Because a transparent iframe of the victim site overlays the page, your click actually lands on the victim page’s **Transfer ₹500** button (you’ll see the alert).

> This is intentionally simplified to visualize the core idea behind clickjacking.

Next steps (later steps in this project):
- Add **X-Frame-Options** and **CSP** headers to block framing.
- Add **frame-busting** and **IntersectionObserver**-based client safeguards.
- Build a **browser extension** that warns about hidden/overlaid clickable elements.
