import { useState } from 'react';
import { apiRequest } from '../api';
import { useAuth } from '../useAuth';
import RecordManager from './RecordManager';

const contactFields = [
  { name: 'firstname', label: 'First name' },
  { name: 'lastname', label: 'Last name' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'message', label: 'Message', type: 'textarea' }
];

function Contact() {
  const { isAdmin } = useAuth();
  const [values, setValues] = useState({ firstname: '', lastname: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitted(false);
    try {
      await apiRequest('/api/contacts', { method: 'POST', body: values });
      setValues({ firstname: '', lastname: '', email: '', message: '' });
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="page-content">
      <h1>Contact Me</h1>
      <p>Email: dding8@my.centennialcollege.ca</p>
      <p>Phone: (416) 569-7051</p>
      <form className="app-form contact-form" onSubmit={submit}>
        <h2>Send a message</h2>
        {contactFields.map((field) => (
          <label key={field.name}>
            {field.label}
            {field.type === 'textarea'
              ? <textarea required value={values[field.name]} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} />
              : <input required type={field.type || 'text'} value={values[field.name]} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} />}
          </label>
        ))}
        {error && <p className="form-message error" role="alert">{error}</p>}
        {submitted && <p className="form-message success" role="status">Thanks for reaching out. Your message has been sent.</p>}
        <button type="submit">Send message</button>
      </form>

      {isAdmin && <RecordManager
        endpoint="/api/contacts"
        title="Contact submissions"
        fields={contactFields}
        createLabel={null}
      />}
    </main>
  );
}

export default Contact;
