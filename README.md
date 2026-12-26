# TVDE Fleet Manager

Fleet management app for BDCARS LDA's TVDE drivers (Uber/Bolt) in Portugal.
Built with Node.js, Express, EJS, Prisma and PostgreSQL.

## Features

- Drivers, cars and car assignments
- Weekly settlements and IVA refunds
- Insurance, maintenance, accidents, expenses and custom payments
- Exports, including PDF payslips
- Driver portal
- Contracts: TVDE contract, Uber declaration and Comodato (Bolt)

## Run locally

```bash
npm install
cp .env.example .env
npx prisma migrate deploy
npm start
```

Before `npx prisma migrate deploy`, set these in `.env`:

| Variable | Value |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `SESSION_SECRET` | A long random string |
| `ADMIN_USERNAME` | Admin login name |
| `ADMIN_PASSWORD_HASH` | bcrypt hash of the admin password |
| `PORT` | `3002` |

Then open http://localhost:3002

## Company stamp and signature

They are added to the TVDE contract and the Comodato (Bolt).
The Uber declaration does not include them.

**Never commit these images to Git.**

### On your computer

Put these files in `private/`:

- `stamp.png`
- `signature.png`

### On Render

Under **Environment > Secret Files**, add:

| Filename | Contents |
|---|---|
| `stamp.b64` | Output of `base64 -i private/stamp.png \| pbcopy` |
| `signature.b64` | Output of `base64 -i private/signature.png \| pbcopy` |

Run each command on a Mac, then paste the copied text (not the command)
into the file contents. Save and redeploy.

## Create a contract

1. Log in and open **Contracts**.
2. Choose the contract type and fill in the details.
3. Check the preview, including the stamp and signature.
4. Click **Descarregar PDF** and save as PDF.

## Update the live site

```bash
git add -A
git commit -m "Describe your change"
git push
```

Check `git status` first and make sure `.env` and `private/` images are not listed.
