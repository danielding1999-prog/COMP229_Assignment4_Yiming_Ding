import { BrowserRouter } from 'react-router-dom';
import MainRouter from './MainRouter';
import Layout from './components/Layout';
import { AuthProvider } from './AuthContext';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout />
        <MainRouter />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;