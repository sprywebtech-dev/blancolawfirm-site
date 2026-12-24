import type { Field } from '../components/ui/Form.astro';

/** Form names appear in the lead email and in D1. Keep them in sync with REQUIRED in worker/index.js. */
const name: Field = { name: 'name', label: 'Name', placeholder: 'Name', required: true, autocomplete: 'name' };
const email: Field = { name: 'email', label: 'Email', type: 'email', placeholder: 'Email Address', required: true, autocomplete: 'email' };
const phone: Field = { name: 'phone', label: 'Phone', type: 'tel', placeholder: 'Phone', autocomplete: 'tel' };
const message: Field = { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Message...', required: true };

export const quickContactForm = {
  formName: 'Quick Contact Form',
  fields: [{ ...name, placeholder: 'Full Name' }, email, { ...phone, required: true }],
};
export const footerForm = { formName: 'Footer Form', fields: [name, email, phone, message] };
export const slideOutForm = { formName: 'Contact Slide-Out Form', fields: [name, email, message] };
export const contactForm = {
  formName: 'Contact Us Form',
  fields: [
    { ...name, half: true },
    { ...email, placeholder: 'Email', half: true },
    { ...phone, label: 'Phone Number', half: true },
    { name: 'subject', label: 'Subject', placeholder: 'Subject', required: true, half: true },
    { ...message, placeholder: 'Tell Us More...' },
  ] satisfies Field[],
};
