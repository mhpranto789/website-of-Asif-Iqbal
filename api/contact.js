const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON request payload.' });
      }
    }

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const organisation = typeof body?.organisation === 'string' ? body.organisation.trim().slice(0, 160) : '';
    const enquiryType = typeof body?.enquiryType === 'string' ? body.enquiryType.trim().slice(0, 40) : 'general';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Missing required fields: name, email, and message are required.',
      });
    }

    if (name.length > 120 || email.length > 200 || message.length > 5000) {
      return res.status(400).json({
        error: 'One or more fields exceed the allowed character limit.',
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        error: 'Invalid email address provided.',
      });
    }

    console.log(
      `[Contact Submission] Category: ${enquiryType} | From: ${name} <${email}> | Org: ${organisation || 'N/A'}`
    );

    return res.status(200).json({
      success: true,
      message: 'Your inquiry has been received. Our team will review your message promptly.',
      receivedAt: new Date().toISOString(),
      referenceId: `INQ-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch (error) {
    console.error('[Contact Error]', error);
    return res.status(500).json({
      error: 'An unexpected server error occurred while processing your message.',
    });
  }
}
