import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Copy, Mail, MessageCircle, Pencil } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './Button';
import { Segmented } from './learn/Segmented';
import { courses, getCourse } from '../data/courses';
import { EMAIL, whatsappLink, type EnquiryIntent } from '../lib/contact';
import {
  MESSAGE_LIMIT,
  buildEnquiryMessage,
  emailLink,
  validateEnquiry,
  type EnquiryErrorCode,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
} from '../lib/enquiry';
import { tx, type Copy as CopyText } from '../lib/text';
import { cn } from '../lib/utils';

const errorText: Record<EnquiryErrorCode, CopyText> = {
  studentRequired: { en: "Enter the student's name.", od: 'ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ ଲେଖନ୍ତୁ।' },
  studentShort: { en: 'The name needs at least 2 characters.', od: 'ନାମରେ ଅତି କମରେ ୨ ଅକ୍ଷର ଦରକାର।' },
  nameLong: { en: 'Please keep the name under 80 characters.', od: 'ନାମ ୮୦ ଅକ୍ଷରରୁ କମ୍ ରଖନ୍ତୁ।' },
  phoneRequired: { en: 'Enter a mobile number so we can reply.', od: 'ଉତ୍ତର ଦେବା ପାଇଁ ମୋବାଇଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ।' },
  phoneInvalid: {
    en: 'Enter a valid 10-digit Indian mobile number, for example 98765 43210.',
    od: 'ଏକ ବୈଧ ୧୦ ଅଙ୍କର ଭାରତୀୟ ମୋବାଇଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ, ଯେପରି 98765 43210।',
  },
  emailInvalid: { en: 'Enter a valid email address, or leave it empty.', od: 'ଏକ ବୈଧ ଇମେଲ୍ ଲେଖନ୍ତୁ, କିମ୍ବା ଖାଲି ରଖନ୍ତୁ।' },
  classRequired: { en: 'Select the class.', od: 'କକ୍ଷା ବାଛନ୍ତୁ।' },
  messageLong: { en: `Please keep the message under ${MESSAGE_LIMIT} characters.`, od: `ବାର୍ତ୍ତା ${MESSAGE_LIMIT} ଅକ୍ଷରରୁ କମ୍ ରଖନ୍ତୁ।` },
};

const fieldOrder: EnquiryField[] = ['student', 'parent', 'phone', 'email', 'className', 'message'];
const classValues = ['5', '6', '7', '8', '9', '10', '11', '12', 'Graduate'];
const odiaDigits = (value: string) => value.replace(/\d/g, (digit) => String.fromCharCode(0x0b66 + Number(digit)));

function Shell({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy-800">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="mt-1">{children}</div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-navy-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

interface Props {
  initialCourse?: string;
  initialIntent: EnquiryIntent;
}

export function EnquiryForm({ initialCourse, initialIntent }: Props) {
  const { language } = useLanguage();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const label = (en: string, od: string) => tx(language, { en, od });

  const [values, setValues] = useState<EnquiryValues>({
    intent: initialIntent,
    student: '',
    parent: '',
    phone: '',
    email: '',
    className: '',
    course: initialCourse && getCourse(initialCourse) ? initialCourse : '',
    batch: '',
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [prepared, setPrepared] = useState<string | null>(null);
  const readyRef = useRef<HTMLDivElement>(null);
  const wasPrepared = useRef(false);
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'failed'>('idle');

  // The form and the confirmation replace each other, so focus follows whichever is now on screen.
  useEffect(() => {
    const ready = prepared !== null;
    if (ready === wasPrepared.current) return;
    wasPrepared.current = ready;
    if (ready) readyRef.current?.focus();
    else (formRef.current?.elements.namedItem('student') as HTMLElement | null)?.focus();
  }, [prepared]);

  const demo = values.intent === 'demo';
  const courseTitle = values.course ? getCourse(values.course)?.title.en : undefined;
  const id = (name: string) => `${uid}-${name}`;

  const update = (next: EnquiryValues) => {
    setValues(next);
    if (attempted) setErrors(validateEnquiry(next));
  };
  const onText = (name: keyof EnquiryValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    update({ ...values, [name]: event.target.value });

  const fieldProps = (name: EnquiryField) => {
    const code = errors[name];
    return {
      id: id(name),
      name,
      'aria-invalid': code ? true : undefined,
      'aria-describedby': code ? `${id(name)}-error` : undefined,
    };
  };
  const errorFor = (name: EnquiryField) => {
    const code = errors[name];
    return code ? tx(language, errorText[code]) : undefined;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setAttempted(true);
    setErrors(found);
    const firstInvalid = fieldOrder.find((name) => found[name]);
    if (firstInvalid) {
      (formRef.current?.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }
    const message = buildEnquiryMessage(values, courseTitle);
    setPrepared(message);
    setCopyState('idle');
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
  };

  const copyMessage = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopyState('done');
    } catch {
      setCopyState('failed');
    }
  };

  if (prepared) {
    const subject = demo ? 'Free demo class request - Ganita Chatasali' : 'Admission enquiry - Ganita Chatasali';
    return (
      <div ref={readyRef} tabIndex={-1} className="py-4">
        <CheckCircle2 className="w-10 h-10 text-gold-700" aria-hidden="true" />
        <h3 className="mt-3 text-2xl font-bold text-navy-900">{label('Your message is ready', 'ଆପଣଙ୍କ ବାର୍ତ୍ତା ପ୍ରସ୍ତୁତ')}</h3>
        <p className="mt-2 text-navy-600 leading-relaxed">
          {label(
            'We opened WhatsApp with your details filled in. Your enquiry reaches the centre only when you press Send in WhatsApp. Nothing has been saved on this website.',
            'ଆପଣଙ୍କ ବିବରଣୀ ସହ WhatsApp ଖୋଲାଗଲା। WhatsApp ରେ Send ଦବାଇଲେ ହିଁ ଆପଣଙ୍କ ପଚାର କେନ୍ଦ୍ରକୁ ପହଞ୍ଚିବ। ଏହି ୱେବସାଇଟ୍ ରେ କିଛି ସଞ୍ଚିତ ହୋଇନାହିଁ।',
          )}
        </p>
        <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-navy-50 border border-slate-200 p-3 text-xs text-navy-800 font-sans">
          {prepared}
        </pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button href={whatsappLink(prepared)} target="_blank" rel="noopener noreferrer" size="md">
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {label('Open WhatsApp again', 'WhatsApp ପୁଣି ଖୋଲନ୍ତୁ')}
          </Button>
          <Button href={emailLink(EMAIL, subject, prepared)} variant="secondary" size="md">
            <Mail className="w-4 h-4" aria-hidden="true" />
            {label('Send by email instead', 'ଇମେଲ୍ ରେ ପଠାନ୍ତୁ')}
          </Button>
          <Button type="button" variant="secondary" size="md" onClick={copyMessage}>
            <Copy className="w-4 h-4" aria-hidden="true" />
            {copyState === 'done'
              ? label('Copied', 'କପି ହେଲା')
              : copyState === 'failed'
                ? label('Copy failed, select the text above', 'କପି ହେଲାନାହିଁ, ଉପର ଲେଖା ଚୟନ କରନ୍ତୁ')
                : label('Copy message', 'ବାର୍ତ୍ତା କପି କରନ୍ତୁ')}
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setPrepared(null)}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline cursor-pointer"
        >
          <Pencil className="w-4 h-4" aria-hidden="true" />
          {label('Edit my details', 'ମୋ ବିବରଣୀ ବଦଳାନ୍ତୁ')}
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <h3 className="text-xl font-bold text-navy-900">
          {demo ? label('Book a free demo class', 'ମାଗଣା ଡେମୋ କ୍ଲାସ୍ ବୁକ୍ କରନ୍ତୁ') : label('Admission enquiry', 'ନାମ ଲେଖା ପଚାର')}
        </h3>
        <p className="text-sm text-navy-500 mt-1">
          {label('A counsellor replies with batch timing and fees.', 'ପରାମର୍ଶଦାତା ବ୍ୟାଚ୍ ସମୟ ଓ ଫି କହିବେ।')}
        </p>
      </div>

      <Segmented<EnquiryIntent>
        label={label('Type of request', 'ଅନୁରୋଧର ପ୍ରକାର')}
        size="sm"
        value={values.intent}
        onChange={(intent) => update({ ...values, intent })}
        options={[
          { id: 'admission', label: label('Admission enquiry', 'ନାମ ଲେଖା ପଚାର') },
          { id: 'demo', label: label('Free demo class', 'ମାଗଣା ଡେମୋ କ୍ଲାସ୍') },
        ]}
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <Shell id={id('student')} label={label('Student name', 'ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ')} required error={errorFor('student')}>
          <input {...fieldProps('student')} value={values.student} onChange={onText('student')} autoComplete="name" required className="field" placeholder={label('Full name', 'ପୂରା ନାମ')} />
        </Shell>
        <Shell id={id('parent')} label={label('Parent or guardian name', 'ଅଭିଭାବକଙ୍କ ନାମ')} error={errorFor('parent')}>
          <input {...fieldProps('parent')} value={values.parent} onChange={onText('parent')} className="field" placeholder={label('Guardian name', 'ଅଭିଭାବକଙ୍କ ନାମ')} />
        </Shell>
        <Shell id={id('phone')} label={label('Mobile number', 'ମୋବାଇଲ୍ ନମ୍ବର')} required error={errorFor('phone')}>
          <input {...fieldProps('phone')} value={values.phone} onChange={onText('phone')} type="tel" inputMode="tel" autoComplete="tel" required className="field" placeholder="98765 43210" />
        </Shell>
        <Shell id={id('email')} label={label('Email address', 'ଇମେଲ୍ ଠିକଣା')} error={errorFor('email')}>
          <input {...fieldProps('email')} value={values.email} onChange={onText('email')} type="email" autoComplete="email" className="field" placeholder="name@email.com" />
        </Shell>
        <Shell id={id('className')} label={label('Class', 'କକ୍ଷା')} required error={errorFor('className')}>
          <select {...fieldProps('className')} value={values.className} onChange={onText('className')} required className="field">
            <option value="" disabled>
              {label('Select class', 'କକ୍ଷା ବାଛନ୍ତୁ')}
            </option>
            {classValues.map((value) => (
              <option key={value} value={value}>
                {value === 'Graduate' ? label('Graduate', 'ସ୍ନାତକ') : label(`Class ${value}`, `କକ୍ଷା ${odiaDigits(value)}`)}
              </option>
            ))}
          </select>
        </Shell>
        <Shell id={id('course')} label={label('Interested course', 'ଆଗ୍ରହୀ ପାଠ୍ୟକ୍ରମ')}>
          <select id={id('course')} name="course" value={values.course} onChange={onText('course')} className="field">
            <option value="">{label('Not sure yet', 'ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ ନୁହେଁ')}</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {tx(language, course.title)}
              </option>
            ))}
          </select>
        </Shell>
      </div>

      <Shell
        id={id('batch')}
        label={demo ? label('Preferred day and time for the demo (optional)', 'ଡେମୋ ପାଇଁ ପସନ୍ଦର ଦିନ ଓ ସମୟ (ଇଚ୍ଛାଧୀନ)') : label('Preferred batch (optional)', 'ପସନ୍ଦର ବ୍ୟାଚ୍ (ଇଚ୍ଛାଧୀନ)')}
        hint={label(
          'Batch timings are not listed online. Write what suits you and the counsellor will confirm what is available.',
          'ବ୍ୟାଚ୍ ସମୟ ଅନଲାଇନରେ ଦିଆଯାଇନାହିଁ। ଆପଣଙ୍କ ସୁବିଧା ଲେଖନ୍ତୁ, ପରାମର୍ଶଦାତା ଉପଲବ୍ଧ ସମୟ ଜଣାଇବେ।',
        )}
      >
        <input id={id('batch')} name="batch" value={values.batch} onChange={onText('batch')} maxLength={120} aria-describedby={`${id('batch')}-hint`} className="field" placeholder={label('For example: evening', 'ଯେପରି: ସନ୍ଧ୍ୟା')} />
      </Shell>

      <Shell id={id('message')} label={label('Message', 'ବାର୍ତ୍ତା')} error={errorFor('message')}>
        <textarea {...fieldProps('message')} value={values.message} onChange={onText('message')} rows={3} className="field" placeholder={label('School, medium, or a question', 'ବିଦ୍ୟାଳୟ, ମାଧ୍ୟମ, କିମ୍ବା ଏକ ପ୍ରଶ୍ନ')} />
        <p className={cn('mt-1 text-xs text-right', values.message.length > MESSAGE_LIMIT ? 'text-rose-700 font-medium' : 'text-navy-500')} aria-hidden="true">
          {values.message.length}/{MESSAGE_LIMIT}
        </p>
      </Shell>

      <Button type="submit" size="md" className="w-full">
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        {demo ? label('Request demo on WhatsApp', 'WhatsApp ରେ ଡେମୋ ମାଗନ୍ତୁ') : label('Send on WhatsApp', 'WhatsApp ରେ ପଠାନ୍ତୁ')}
      </Button>
      <p className="text-xs text-navy-500 leading-relaxed">
        {label(
          'This opens WhatsApp with your details filled in. Nothing is stored on this website: the counsellor gets your enquiry when you press Send in WhatsApp.',
          'ଏହା ଆପଣଙ୍କ ବିବରଣୀ ସହ WhatsApp ଖୋଲେ। ଏହି ୱେବସାଇଟ୍ ରେ କିଛି ସଞ୍ଚିତ ହୁଏନାହିଁ: WhatsApp ରେ Send ଦବାଇଲେ ପରାମର୍ଶଦାତା ଆପଣଙ୍କ ପଚାର ପାଇବେ।',
        )}
      </p>
    </form>
  );
}
