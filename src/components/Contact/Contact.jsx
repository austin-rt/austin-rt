import './Contact.css';
import { useRef, useContext, useState } from 'react';
import { MdOutlineEmail } from 'react-icons/md';
import { ImLinkedin } from 'react-icons/im';
import { FiPhoneCall } from 'react-icons/fi';
import { RefContext } from '../../context/RefContext';
import { contactOptions, sections } from '../../data/profile';

const CONTACT_ICONS = {
  email: MdOutlineEmail,
  linkedin: ImLinkedin,
  phone: FiPhoneCall,
};

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const { contact } = useContext(RefContext);

  const form = useRef(null);
  const formFeedback = useRef(null);

  const sendEmail = async e => {
    e.preventDefault();
    const formElement = e.target;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(formElement))),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      formElement.reset();
      setStatus('sent');
      setTimeout(() => setStatus('idle'), 10000);
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section
      id='contact'
      ref={contact}
    >
      <h5>{sections.contact.kicker}</h5>
      <h2>{sections.contact.title}</h2>

      <div className='container contact__container'>
        <div className='contact__options'>
          {contactOptions.map(({ type, title, cta, href }) => {
            const Icon = CONTACT_ICONS[type];
            return (
              <a
                key={type}
                href={href}
                target='_blank'
                rel='noopener noreferrer'
              >
                <article className='contact__option'>
                  <Icon className='contact__option-icon icon' />
                  <h4>{title}</h4>
                  <p>{cta}</p>
                </article>
              </a>
            );
          })}
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
        >
          <input
            type='text'
            name='name'
            placeholder='Your Name'
            required={true}
          />
          <input
            type='email'
            name='email'
            placeholder='Your Email'
            required={true}
          />
          <textarea
            name='message'
            rows='7'
            placeholder="What's on your mind?"
            required={true}
          />
          <button
            type='submit'
            className='btn btn-primary form__btn'
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending' : status === 'sent' ? 'Send Another' : 'Send'}
          </button>
        </form>
      </div>
      <div className='form-feedback-container'>
        <h5
          className={`form-feedback ${status === 'sent' || status === 'failed' ? '' : 'hidden'}`}
          ref={formFeedback}
          role='status'
        >
          {status === 'failed'
            ? "Sorry, that didn't send. Please email me instead."
            : "Thanks for reaching out! I'll get back to you as soon as I can!"}
        </h5>
      </div>
    </section>
  );
};

export default Contact;
