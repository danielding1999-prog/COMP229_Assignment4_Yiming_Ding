import DB from '../assets/ER_Diagram_DB4Hotel.webp';
import python from '../assets/python.webp';
import landingPage from '../assets/Landing_Page.webp';

function Service(){
    return (
        <div>
            <h1>My Services</h1>
            <p>This is a description of my services.</p>
            <h2>Service 1: Web Development</h2>
            <img src={landingPage} width="877" height="400" loading="lazy" decoding="async" style = {{ height: '200px', width: 'auto' }} alt="Landing Page" />
            <h2>Service 2: General Programming</h2>
            <img src={python} width="711" height="400" loading="lazy" decoding="async" style = {{ height: '200px', width: 'auto' }} alt="Python" />
            <h2>Service 3: Database Management</h2>
            <img src={DB} width="910" height="400" loading="lazy" decoding="async" style = {{ height: '200px', width: 'auto' }} alt="Database Diagram" />
        </div>
    );
}

export default Service;