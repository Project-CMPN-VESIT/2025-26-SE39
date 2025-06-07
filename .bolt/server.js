const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true,
}));
app.use(express.json());

// Test route to confirm server is running
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// Test email route
app.get('/test-email', async (req, res) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'aryamanrjh@gmail.com',
      pass: 'ixvqzfjdohusuwf',
    },
  });

  const mailOptions = {
    from: 'aryamanrjh@gmail.com',
    to: 'aryamanrjh@gmail.com',
    subject: 'Test Email',
    text: 'This is a test email from Nodemailer.',
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Test email sent successfully' });
  } catch (error) {
    console.error('Test email error:', error);
    res.status(500).json({ error: 'Failed to send test email', details: error.message });
  }
});

app.post('/api/send-email', async (req, res) => {
  const formData = req.body;
  const requiredFields = ['name', 'contactNumber', 'dateOfBirth', 'gender', 'residentialAddress', 'aadharNumber', 'formType', 'TransactionID'];
  const missingFields = requiredFields.filter(field => !formData[field]);
  if (missingFields.length > 0) {
    return res.status(400).json({ error: `Missing required fields: ${missingFields.join(', ')}` });
  }
  if (formData.formType === 'intern') {
    const internFields = ['collegeName', 'collegeAddress', 'presentEducation', 'startDate', 'endDate'];
    const missingInternFields = internFields.filter(field => !formData[field]);
    if (missingInternFields.length > 0) {
      return res.status(400).json({ error: `Missing intern fields: ${missingInternFields.join(', ')}` });
    }
  } else if (formData.formType === 'volunteer' && !formData.preferredActivity) {
    return res.status(400).json({ error: 'Preferred activity is required for volunteers' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'aryamanrjh@gmail.com',
      pass: 'ixvqzfjdohusuwf',
    },
  });

  const mailContent = `
    ${formData.formType === 'intern' ? 'Internship' : 'Volunteer'} Application:
    Name: ${formData.name}
    Contact Number: ${formData.contactNumber}
    Date of Birth: ${formData.dateOfBirth}
    Gender: ${formData.gender}
    Residential Address: ${formData.residentialAddress}
    Aadhar Number: ${formData.aadharNumber}
    Transaction ID: ${formData.TransactionID}
    ${formData.formType === 'intern' ? `
    College Name: ${formData.collegeName}
    College Address: ${formData.collegeAddress}
    Present Education: ${formData.presentEducation}
    Start Date: ${formData.startDate}
    End Date: ${formData.endDate}
    ` : `
    Preferred Activity: ${formData.preferredActivity}
    `}
  `;

  const mailOptions = {
    from: 'aryamanrjh@gmail.com',
    to: 'aryamanrjh@gmail.com',
    subject: `${formData.formType === 'intern' ? 'Internship' : 'Volunteer'} Application from ${formData.name}`,
    text: mailContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', {
      message: error.message,
      stack: error.stack,
      formData: { ...req.body, aadharNumber: '[REDACTED]' },
    });
    res.status(500).json({ error: 'Failed to send email', details: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});