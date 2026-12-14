import { addresses, configured, database } from './admissions.mjs';

export function deliveryConfigured() {
  return configured('RESEND_API_KEY', 'ADMISSIONS_FROM_EMAIL', 'ADMISSIONS_DASHBOARD_URL')
    && addresses('ADMISSIONS_RECIPIENTS').length > 0;
}

export async function deliverEnquiryEmails(id = null) {
  if (!deliveryConfigured()) throw new Error('Admissions email settings are incomplete');
  const claimed = await database('rpc/claim_admissions_emails', { method: 'POST', body: { p_id: id } });
  await Promise.all(claimed.map(async (item) => {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST', signal: AbortSignal.timeout(6500),
        headers: {
          Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Content-Type': 'application/json',
          'Idempotency-Key': 'admissions/' + item.id
        },
        body: JSON.stringify({
          from: process.env.ADMISSIONS_FROM_EMAIL,
          to: addresses('ADMISSIONS_RECIPIENTS'),
          reply_to: item.email,
          subject: 'New G.S. Residential School admissions enquiry',
          text: [
            'Parent or guardian: ' + item.parent,
            'Email: ' + item.email,
            'Phone: ' + (item.phone || 'Not provided'),
            'Class of interest: ' + item.grade,
            '',
            item.question,
            '',
            'Manage this enquiry in the staff dashboard:',
            process.env.ADMISSIONS_DASHBOARD_URL,
            'Reference ' + item.id
          ].join('\n')
        })
      });
      if (!response.ok) throw new Error('Email provider returned ' + response.status);
      await database('admissions_enquiries?id=eq.' + item.id, {
        method: 'PATCH', body: { email_sent_at: new Date().toISOString() }
      });
    } catch (error) {
      console.error('Admissions notification will be retried', item.id, error.message);
    }
  }));
}
