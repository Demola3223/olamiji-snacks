# Backend Setup for Email Orders

## Quick Start

1. **Install Node.js** if you haven't already: https://nodejs.org

2. **Create `.env` file** in the Olamiji Snacks folder:
   ```
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   PORT=3000
   ```

3. **Get Gmail App Password**:
   - Go to https://myaccount.google.com
   - Security → App passwords (requires 2FA enabled)
   - Select Mail + Windows Computer
   - Copy the 16-character password into `.env`

4. **Install & Start**:
   ```bash
   cd '/Users/oyelakinderborahabike/Olamiji Snacks'
   npm install
   npm start
   ```

5. **Test**: Open http://localhost:3000 in your browser

## How It Works

✅ All contact forms now send to **oyelakindeborah6@gmail.com**
✅ Email address stored securely in backend (not visible in frontend)
✅ Order data captured with customer details
✅ Newsletter subscriptions tracked

## Files Created

- `server.js` - Express backend server
- `package.json` - Node dependencies
- `.env.example` - Template for environment variables

## Important Security Notes

- **Never** commit `.env` to version control
- **Never** hardcode email passwords in frontend code
- **Always** use app-specific passwords for Gmail
- Keep `EMAIL_PASSWORD` secret
