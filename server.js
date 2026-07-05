require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();

// Middleware
// Restrict CORS to only local development hosts by default.
const allowedOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];
app.use(cors({ origin: allowedOrigins }));
// Basic security middleware
app.use(helmet());
// Rate limiting for form endpoints
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);
// Hide framework information
app.disable('x-powered-by');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files but do NOT expose dotfiles (eg. .env)
app.use(express.static(path.join(__dirname), { dotfiles: 'deny' }));

// Deny direct access to sensitive project files
app.use((req, res, next) => {
  const denyList = [
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/.env',
    '/BACKEND_SETUP.md',
    '/.git'
  ];

  if (denyList.includes(req.path) || /\.(sh|env|lock|md|git)$/.test(req.path)) {
    return res.status(404).send('Not found');
  }

  next();
});

// Basic security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade');
  next();
});

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password'
  },
  tls: { rejectUnauthorized: true }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.RECIPIENT_EMAIL || 'oyelakindeborah6@gmail.com',
    subject: `Contact Form: ${subject}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <hr>
      <p><small>Received at: ${new Date().toLocaleString()}</small></p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
});

// Newsletter endpoint
app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.RECIPIENT_EMAIL || 'oyelakindeborah6@gmail.com',
    subject: 'New Newsletter Subscription',
    html: `
      <h2>New Newsletter Subscriber</h2>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subscribed at:</strong> ${new Date().toLocaleString()}</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Successfully subscribed!' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to subscribe. Please try again.' });
  }
});

// Order submission endpoint
app.post('/api/order', async (req, res) => {
  const { items, name, phone, email, address, notes } = req.body;

  if (!name || !phone || !items || items.length === 0) {
    return res.status(400).json({ error: 'Missing required order information' });
  }

  const itemsList = items.map(item => `• ${item.name}`).join('<br>');

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.RECIPIENT_EMAIL || 'oyelakindeborah6@gmail.com',
    subject: `🔥 New Order from ${name}`,
    html: `
      <h2>New Order Received!</h2>
      <p><strong>Customer Name:</strong> ${name}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email || 'Not provided'}</p>
      <p><strong>Address:</strong> ${address || 'Not provided'}</p>
      <p><strong>Items Ordered:</strong></p>
      <p>${itemsList}</p>
      <p><strong>Special Notes:</strong> ${notes || 'None'}</p>
      <hr>
      <p><small>Order received at: ${new Date().toLocaleString()}</small></p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Order submitted! We will contact you shortly.' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to submit order. Please call directly.' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🍟 Olamiji Snacks server running on port ${PORT}`);
  console.log(`Send forms to: http://localhost:${PORT}`);
});
