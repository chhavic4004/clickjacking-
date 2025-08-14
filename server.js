// Two tiny Express servers to simulate different origins via different ports.
const express = require('express');
const path = require('path');

/** Toggle protections on the VICTIM app */
const PROTECT = false; // <-- set to true in Step 5

// ---------------- Victim app :3000 ----------------
const victim = express();

victim.use((req, res, next) => {
  if (PROTECT) {
    // Primary defense (modern)
    res.setHeader('Content-Security-Policy', "frame-ancestors 'self'");
    // Legacy/backup
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  }
  next();
});

victim.use(express.static(path.join(__dirname, 'victim')));
victim.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'victim', 'index.html'));
});
// Map /danger to the same page so the attacker can use either path
victim.get('/danger', (req, res) => {
  res.sendFile(path.join(__dirname, 'victim', 'index.html'));
});

victim.listen(3000, () =>
  console.log('Victim app running at  http://localhost:3000')
);

// ---------------- Attacker app :4000 --------------
const attacker = express();
attacker.use(express.static(path.join(__dirname, 'attacker')));
attacker.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'attacker', 'index.html'));
});
attacker.listen(4000, () =>
  console.log('Attacker app running at http://localhost:4000')
);
