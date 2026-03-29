import { getHealthStatus } from '../../shared/submissions.js';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json',
};

export default async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (request.method !== 'GET') {
    return new Response(
      JSON.stringify({
        success: false,
        message: 'Method not allowed.',
      }),
      {
        status: 405,
        headers,
      }
    );
  }

  return new Response(JSON.stringify(getHealthStatus()), {
    status: 200,
    headers,
  });
};
