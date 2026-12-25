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
  const fs = require('fs');
  const name = req.params.name;
  const file = SEAL_FILES[name];
  if (!file) return res.sendStatus(404);
  res.set('Cache-Control', 'private, no-store');
  const local = SEAL_DIR + '/' + file;
  const secret = '/etc/secrets/' + name + '.b64';
  if (fs.existsSync(local)) return res.sendFile(local);
  if (fs.existsSync(secret)) return res.type('png').send(Buffer.from(fs.readFileSync(secret, 'utf8'), 'base64'));
  res.sendStatus(404);
});

module.exports = router;
