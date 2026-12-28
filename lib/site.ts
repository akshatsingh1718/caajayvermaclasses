/** Accepts "example.com", "https://example.com/" or nothing, so a typo in the host's settings cannot break the build. */
function siteUrl(value = '') {
  const url = value.trim().replace(/\/+$/, '') || 'https://django-caajayvermaclasses.vercel.app';
  return /^https?:\/\//.test(url) ? url : `https://${url}`;
}

export const site = {
  name: 'CA Ajay Verma Classes',
  url: siteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  description:
    'CA, CS and CMA coaching in East Patel Nagar, New Delhi since 1987. Classroom and live online batches, with a video backup of every class.',
  address: ['12/4, Main Market', 'East Patel Nagar', 'New Delhi 110008'],
  phones: [
    { label: '+91 98100 46270', href: 'tel:+919810046270' },
    { label: '+91 77038 32018', href: 'tel:+917703832018' },
    { label: '011 7961 0736', href: 'tel:+911179610736' },
  ],
  email: 'ajayvermaclasses@yahoo.co.in',
  hours: 'Monday to Saturday, 7:00 AM to 7:00 PM',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/ajayvermaclasses' },
    { label: 'Instagram', href: 'https://www.instagram.com/caajayvermaclasses' },
    { label: 'YouTube', href: 'https://www.youtube.com/@caajayvermaclasses' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ca-ajay-verma-classes-02003a171/' },
  ],
};

export function whatsapp(text = 'Hi, I want to connect regarding CA Ajay Verma Classes') {
  return `https://api.whatsapp.com/send?phone=919810046270&text=${encodeURIComponent(text)}`;
}
