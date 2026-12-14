import { configured } from '../lib/admissions.mjs';
import { deliveryConfigured, deliverEnquiryEmails } from '../lib/delivery.mjs';

export const config = { schedule: '*/5 * * * *' };

export default async function retryAdmissionsEmails() {
  if (configured('SUPABASE_URL', 'SUPABASE_SERVICE_KEY') && deliveryConfigured()) {
    await deliverEnquiryEmails();
  }
  return new Response(null, { status: 204 });
}
