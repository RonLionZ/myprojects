import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
 
import Student from "./student";
import Counter from "./state";
import Notification from "./notification";
import RegistrationForm from './registration';
import Navbar from './Navbar';
import Welcome from './welclome';
import About from './about';

function App() {
    return (
        <Router>
            <div>
                {/* Navigation Menu */}
                <Navbar />
                   

                {/* Route Definitions */}
                <Routes>
                    <Route path="/" element={<Welcome />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/students" element={
<div>
    <h1>Student List</h1>
    <Student name="John" age={18} classy="JSS1A" gender="Male" math="Math" m1={90} english="English" m2={85} />
    <Student name="Mary" age={20} classy="JSS1B" gender="Female" math="Math" m1={95} english="English" m2={80} />
</div>
                    } />
                    <Route path="/counter" element={<Counter />} />
                    <Route path="/notification" element={<Notification unread={5} />} />
                    <Route path="/registration" element={<RegistrationForm />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;