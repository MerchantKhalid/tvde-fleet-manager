const express = require('express');
const path = require('path');
const router = express.Router();
const prisma = require('../db');

// GENERATE CONTRACT (form + live preview + print-to-PDF)
router.get('/', async (req, res) => {
  const drivers = await prisma.driver.findMany({
    where: { status: 'ACTIVE' },
    include: { currentCar: true },
    orderBy: { name: 'asc' },
  });
  res.render('contracts/new', { drivers });
});

// UBER DECLARATION (form + live preview + print-to-PDF)
router.get('/uber-declaration', async (req, res) => {
  const drivers = await prisma.driver.findMany({
    where: { status: 'ACTIVE' },
    include: { currentCar: true },
    orderBy: { name: 'asc' },
  });
  res.render('contracts/uber-declaration', { drivers });
});

// BOLT DECLARATION / COMODATO (form + live preview + print-to-PDF)
router.get('/bolt-declaration', async (req, res) => {
  const drivers = await prisma.driver.findMany({
    where: { status: 'ACTIVE' },
    include: { currentCar: true },
    orderBy: { name: 'asc' },
  });
  res.render('contracts/bolt-declaration', { drivers });
});

// COMPANY STAMP + SIGNATURE
// Kept outside src/public, so only a logged-in admin can load them.
const SEAL_DIR = path.join(__dirname, '../../private');
const SEAL_FILES = { stamp: 'stamp.png', signature: 'signature.png' };

router.get('/seal/:name', (req, res) => {
  const file = SEAL_FILES[req.params.name];
  if (!file) return res.sendStatus(404);
  res.sendFile(file, { root: SEAL_DIR, headers: { 'Cache-Control': 'private, no-store' } }, (err) => {
    if (err && !res.headersSent) res.sendStatus(404);
  });
});

module.exports = router;
