require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sendVerificationEmail, sendWelcomeEmail } = require('./send-verification');


const app = express();
app.use(cors());
app.use(express.json());

app.post('/send-verification', async (req, res) => {
  try {
    const { email, name, code } = req.body;
    const result = await sendVerificationEmail({ email, name, code });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/send-welcome', async (req, res) => {
  try {
    const { email, name } = req.body;
    const result = await sendWelcomeEmail({ email, name });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log(`http://localhost:3001`));
