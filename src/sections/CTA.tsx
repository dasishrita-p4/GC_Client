import { useState, type FormEvent } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { PHONE_TEL, phoneDisplay, whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';

export const CTA = () => {
  const { language, t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      'Admission enquiry — Ganita Chatasali',
      `Student: ${data.get('student')}`,
      `Parent: ${data.get('parent') || '-'}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email') || '-'}`,
      `Class: ${data.get('className')}`,
      `Course: ${data.get('course') || '-'}`,
      `Message: ${data.get('message') || '-'}`,
    ];
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  const label = (en: string, od: string) => tx(language, { en, od });

  return (
    <section id="enroll" className="section">
      <div className="shell grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-navy-950 tracking-tight">{t('cta', 'heading')}</h2>
          <div className="mt-3 h-1 w-12 rounded-full bg-gold-500" />
          <p className="mt-4 text-lg text-navy-600 max-w-md">{t('cta', 'text')}</p>
          <p className="mt-4 text-navy-600 max-w-md">
            {label(
              'The form opens WhatsApp with your details, so a counsellor can reply on the same chat.',
              'ଫର୍ମ ଆପଣଙ୍କ ବିବରଣୀ ସହ WhatsApp ଖୋଲେ, ଯାହାଫଳରେ ପରାମର୍ଶଦାତା ସେହି ଚାଟ୍ ରେ ଉତ୍ତର ଦେଇପାରିବେ।',
            )}
          </p>
          <Button href={`tel:${PHONE_TEL}`} variant="secondary" size="lg" className="mt-6">
            <Phone className="w-5 h-5" />
            {phoneDisplay(language)}
          </Button>
        </div>

        <div id="enroll-form" className="card p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="w-12 h-12 text-gold-700 mx-auto" />
              <h3 className="mt-3 text-2xl font-bold text-navy-900">
                {label('WhatsApp is ready', 'WhatsApp ପ୍ରସ୍ତୁତ')}
              </h3>
              <p className="mt-2 text-navy-600">
                {label(
                  'Send the message that opened so the counsellor receives your class and phone number.',
                  'ଖୋଲିଥିବା ମେସେଜ୍ ପଠାନ୍ତୁ, ଯାହାଫଳରେ ପରାମର୍ଶଦାତା ଆପଣଙ୍କ କକ୍ଷା ଓ ଫୋନ୍ ନମ୍ବର ପାଇବେ।',
                )}
              </p>
              <button type="button" className="mt-5 text-sm font-semibold text-navy-900 underline cursor-pointer" onClick={() => setSent(false)}>
                {label('Write another enquiry', 'ଆଉ ଏକ ପଚାର ଲେଖନ୍ତୁ')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-navy-900">{label('Admission enquiry', 'ନାମ ଲେଖା ପଚାର')}</h3>
                <p className="text-sm text-navy-500 mt-1">
                  {label('A counsellor replies with batch timing and fees.', 'ପରାମର୍ଶଦାତା ବ୍ୟାଚ୍ ସମୟ ଓ ଫି କହିବେ।')}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={label('Student name', 'ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ')} name="student" required placeholder={label('Full name', 'ପୂରା ନାମ')} />
                <Field label={label('Parent name', 'ଅଭିଭାବକଙ୍କ ନାମ')} name="parent" placeholder={label('Guardian name', 'ଅଭିଭାବକଙ୍କ ନାମ')} />
                <Field label={label('Phone number', 'ଫୋନ୍ ନମ୍ବର')} name="phone" type="tel" required placeholder="+91" />
                <Field label={label('Email', 'ଇମେଲ୍')} name="email" type="email" placeholder="name@email.com" />
                <Select
                  label={label('Class', 'କକ୍ଷା')}
                  name="className"
                  required
                  placeholder={label('Select class', 'କକ୍ଷା ବାଛନ୍ତୁ')}
                  options={['5', '6', '7', '8', '9', '10', '11', '12', 'Graduate']}
                />
                <Select
                  label={label('Course interest', 'ପାଠ୍ୟ ଆଗ୍ରହ')}
                  name="course"
                  placeholder={label('Select course', 'ପାଠ୍ୟ ବାଛନ୍ତୁ')}
                  options={['Foundation', 'Class 9 & 10', '+2 Science', 'JEE', 'NEET', 'CHSE Odisha', 'Graduate Mathematics']}
                />
              </div>
              <label className="block text-sm font-medium text-navy-800">
                {label('Message', 'ବାର୍ତ୍ତା')}
                <textarea name="message" rows={3} className="field mt-1" placeholder={label('School, medium, or a question', 'ବିଦ୍ୟାଳୟ, ମାଧ୍ୟମ, କିମ୍ବା ଏକ ପ୍ରଶ୍ନ')} />
              </label>
              <Button type="submit" size="md" className="w-full">
                {label('Send on WhatsApp', 'WhatsApp ରେ ପଠାନ୍ତୁ')}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium text-navy-800">
      {label}
      {required ? ' *' : ''}
      <input name={name} type={type} required={required} placeholder={placeholder} className="field mt-1" />
    </label>
  );
}

function Select({
  label,
  name,
  required,
  placeholder,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  placeholder: string;
  options: string[];
}) {
  return (
    <label className="block text-sm font-medium text-navy-800">
      {label}
      {required ? ' *' : ''}
      <select name={name} required={required} defaultValue="" className="field mt-1">
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
