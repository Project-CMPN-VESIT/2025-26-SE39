import { submitDonationSubmission } from '../../shared/submissions.js';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers,
  });
}

export default async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (request.method !== 'POST') {
    return jsonResponse(405, {
      success: false,
      message: 'Method not allowed.',
    });
  }

  try {
    const donationData = await request.json();
    const result = await submitDonationSubmission(donationData);

    return jsonResponse(200, result);
  } catch (error) {
    console.error('Error processing donation submission:', error);

    return jsonResponse(error.statusCode || 500, {
      success: false,
      message: error.message || 'Server error processing the donation.',
    });
  }
};
