const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/auth');
const assignmentRoutes = require('./routes/assignments');
const submissionRoutes = require('./routes/submissions');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const authLimiter = rateLimit({ windowMs: 60*1000, max: 10, message: 'Too many requests' });
app.use('/api/auth', authLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api', submissionRoutes);

app.get('/health', (req, res) => res.json({ ok: true }));

module.exports = app;
