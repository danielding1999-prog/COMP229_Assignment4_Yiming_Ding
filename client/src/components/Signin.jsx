import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../useAuth';

function Signin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await login(values);
      navigate(location.state?.from || '/', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  return (
    <main className="page-content">
      <h1>Sign in</h1>
      <form className="app-form auth-form" onSubmit={submit}>
        <label>Email<input required type="email" autoComplete="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} /></label>
        <label>Password<input required type="password" autoComplete="current-password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} /></label>
        {error && <p className="form-message error" role="alert">{error}</p>}
        <button type="submit">Sign in</button>
      </form>
      <p className="auth-prompt">Need an account? <Link to="/signup">Sign up</Link></p>
    </main>
  );
}

export default Signin;
