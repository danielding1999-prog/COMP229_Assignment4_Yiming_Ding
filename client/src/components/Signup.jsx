import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../useAuth';

function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await signup(values);
      setMessage('Account created. You can now sign in.');
      setTimeout(() => navigate('/signin'), 900);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="page-content">
      <h1>Create an account</h1>
      <form className="app-form auth-form" onSubmit={submit}>
        <label>Name<input required autoComplete="name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} /></label>
        <label>Email<input required type="email" autoComplete="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} /></label>
        <label>Password<input required type="password" minLength={8} autoComplete="new-password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} /></label>
        {error && <p className="form-message error" role="alert">{error}</p>}
        {message && <p className="form-message success" role="status">{message}</p>}
        <button type="submit">Sign up</button>
      </form>
      <p className="auth-prompt">Already registered? <Link to="/signin">Sign in</Link></p>
    </main>
  );
}

export default Signup;
