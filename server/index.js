import express from 'express';
import cors from 'cors';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import { createRequire } from "module";
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const require = createRequire(import.meta.url);
const creds = require("./credentials.json");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const SPREADSHEET_ID = '1tSMV1Q_rjLj4uj3hcjD8SnYppEtDoSX6Kl39B4i554M';

// Initialize auth
const serviceAccountAuth = new JWT({
  email: creds.client_email,
  key: creds.private_key,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const doc = new GoogleSpreadsheet(SPREADSHEET_ID, serviceAccountAuth);

// Initialize Mailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post('/api/submit-form', async (req, res) => {
  try {
    const formData = req.body;

    // Log the received data
    console.log('--- New Form Submission Received ---', formData.name);

    // Load document properties and worksheets
    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0]; // first worksheet

    const rowData = {
      'Type': formData.formType || '',
      'Name': formData.name || '',
      'Contact': formData.contactNumber || '',
      'DOB': formData.dateOfBirth || '',
      'Gender': formData.gender || '',
      'Address': formData.residentialAddress || '',
      'Selected College': formData.collegeName || '',
      'Education': formData.presentEducation || '',
      'Start Date': formData.startDate || '',
      'End Date': formData.endDate || '',
      'Aadhar': formData.aadharNumber || '',
      'Activity': formData.preferredActivity || '',
      'Transaction ID': formData.TransactionID || '',
      'Submitted At': new Date().toISOString()
    };

    await sheet.addRow(rowData);
    console.log('Successfully saved to Google Sheets!');

    // Instantly Dispatch Email Notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFICATION_EMAIL || 'aarnafoundation01@gmail.com', // Sends the notification directly to the specified email
      subject: `New ${formData.formType === 'intern' ? 'Internship' : 'Volunteer'} Application: ${formData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #00af91;">New Application Received!</h2>
          <hr/>
          <p><strong>Name:</strong> ${formData.name}</p>
          <p><strong>Contact:</strong> ${formData.contactNumber}</p>
          <p><strong>DOB:</strong> ${formData.dateOfBirth}</p>
          <p><strong>Gender:</strong> ${formData.gender}</p>
          <p><strong>Address:</strong> ${formData.residentialAddress}</p>
          <p><strong>Selected College:</strong> ${formData.collegeName}</p>
          <p><strong>Education:</strong> ${formData.presentEducation}</p>
          <p><strong>Start Date:</strong> ${formData.startDate}</p>
          <p><strong>End Date:</strong> ${formData.endDate}</p>
          <p><strong>Aadhar:</strong> ${formData.aadharNumber}</p>
          <p><strong>Activity:</strong> ${formData.preferredActivity}</p>
          <p><strong>Transaction ID:</strong> ${formData.TransactionID}</p>
          <hr/>
          <p style="font-size: 12px; color: #888;">This email was securely and automatically dispatched by Aarna Foundation's server.</p>
        </div>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Successfully securely dispatched email notification!');
    } catch (emailErr) {
      console.error('Failed to securely dispatch email:', emailErr);
    }

    res.status(200).json({
      success: true,
      message: 'Application securely saved to Google Sheets!'
    });
  } catch (error) {
    console.error('Error processing submission to Sheets:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing the application: ' + error.message
    });
  }
});

app.post('/api/submit-donation', async (req, res) => {
  try {
    const donationData = req.body;
    console.log('--- New Donation Received ---', donationData.firstName);

    await doc.loadInfo();
    let sheet = doc.sheetsByTitle['Donations'];
    
    // Create the Donations sheet if it doesn't already exist
    if (!sheet) {
      sheet = await doc.addSheet({
        title: 'Donations',
        headerValues: ['Type', 'Name', 'Email', 'Phone', 'Address', 'Amount', 'Fund/Items', 'Transaction ID', 'Submitted At']
      });
      console.log('Created new "Donations" worksheet in Google Sheet.');
    }

    const rowData = {
      'Type': donationData.type === 'monetary' ? 'Monetary' : 'In-Kind',
      'Name': `${donationData.firstName || ''} ${donationData.lastName || ''}`.trim(),
      'Email': donationData.email || '',
      'Phone': donationData.phone || '',
      'Address': donationData.address || '',
      'Amount': donationData.type === 'monetary' ? donationData.amount : '',
      'Fund/Items': donationData.type === 'monetary' ? donationData.fund : donationData.items.map(item => `${item.quantity} x ${item.itemName}`).join(', '),
      'Transaction ID': donationData.transactionId || '',
      'Submitted At': new Date().toISOString()
    };

    await sheet.addRow(rowData);
    console.log('Successfully saved Donation to Google Sheets!');

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFICATION_EMAIL || 'aarnafoundation01@gmail.com',
      subject: `New ${donationData.type === 'monetary' ? 'Monetary' : 'In-Kind'} Donation Received`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #00af91;">New Donation Received!</h2>
          <hr/>
          <p><strong>Name:</strong> ${rowData['Name']}</p>
          <p><strong>Email:</strong> ${rowData['Email']}</p>
          <p><strong>Phone:</strong> ${rowData['Phone']}</p>
          <p><strong>Address:</strong> ${rowData['Address']}</p>
          <p><strong>Donation Type:</strong> ${rowData['Type']}</p>
          ${donationData.type === 'monetary' ? `
            <p><strong>Amount:</strong> ₹${rowData['Amount']}</p>
            <p><strong>Fund:</strong> ${rowData['Fund/Items']}</p>
            <p><strong>Transaction ID:</strong> ${rowData['Transaction ID']}</p>
          ` : `
            <p><strong>Items Donated:</strong> ${rowData['Fund/Items']}</p>
          `}
          <hr/>
          <p style="font-size: 12px; color: #888;">This email was securely and automatically dispatched by Aarna Foundation's server.</p>
        </div>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Successfully securely dispatched donation email notification!');
    } catch (emailErr) {
      console.error('Failed to securely dispatch donation email:', emailErr);
    }

    res.status(200).json({
      success: true,
      message: 'Donation securely saved to Google Sheets!'
    });
  } catch (error) {
    console.error('Error processing donation to Sheets:', error);
    res.status(500).json({
      success: false,
      message: 'Server error processing the donation: ' + error.message
    });
  }
});

// Simple health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', server: 'Aarna Foundation Backend API' });
});

// Serve frontend static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
