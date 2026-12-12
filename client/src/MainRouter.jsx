import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
const About = lazy(() => import('./components/About'));
const ClickButton = lazy(() => import('./components/Counter'));
const Project = lazy(() => import('./components/Project'));
const Education = lazy(() => import('./components/Education'));
const Service = lazy(() => import('./components/Service'));
const Contact = lazy(() => import('./components/Contact'));
const Signin = lazy(() => import('./components/Signin'));
const Signup = lazy(() => import('./components/Signup'));

const MainRouter = () => {
    return (
        <Suspense fallback={<main className="page-content" aria-live="polite">Loading page...</main>}>
            <Routes>
                <Route exact path="/" element={<Home />} />
                <Route exact path="/About" element={<About />} />
                <Route exact path="/Counter" element={<ClickButton />} />
                <Route exact path="/Project" element={<Project />} />
                <Route exact path="/Education" element={<Education />} />
                <Route exact path="/Service" element={<Service />} />
                <Route exact path="/Contact" element={<Contact />} />
                <Route path="/signin" element={<Signin />} />
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </Suspense>
    )}

export default MainRouter;