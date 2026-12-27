const ENQUIRY_ENDPOINT = 'https://api.web3forms.com/submit';
const ENQUIRY_TIMEOUT_MS = 15000;

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  childAge: string;
}

// 'YYYY-MM-DD' (vrijednost date inputa) -> 'DD. MM. YYYY.'
const formatDate = (isoDate: string) => {
  const [year, month, day] = isoDate.split('-');
  return `${day}. ${month}. ${year}.`;
};

/**
 * Sends an enquiry to the EduPlay inbox through Web3Forms.
 * Resolves only when the service confirms it accepted the enquiry; throws in every other case.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  // Web3Forms access keys are public by design: they only allow sending to the linked inbox.
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    throw new Error('VITE_WEB3FORMS_ACCESS_KEY is not set, so enquiries cannot be delivered.');
  }

  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Novi upit s weba: ${enquiry.service}`,
      from_name: 'EduPlay web',
      replyto: enquiry.email,
      'Ime i prezime': enquiry.name,
      'E-mail': enquiry.email,
      'Broj mobitela': enquiry.phone,
      'Željeni program': enquiry.service,
      'Željeni datum': formatDate(enquiry.date),
      'Dob djeteta': enquiry.childAge,
    }),
    signal: AbortSignal.timeout(ENQUIRY_TIMEOUT_MS),
  });

  const result = await response.json();
  if (!response.ok || result.success !== true) {
    throw new Error(`Enquiry was not accepted (HTTP ${response.status}): ${result.message ?? 'no message'}`);
  }
}
