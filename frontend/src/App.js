import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import CreateEvent from './components/CreateEvent';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [view, setView] = useState('login');
    const [selectedEvent, setSelectedEvent] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setView('dashboard');
        }
    }, []);

    const renderView = () => {
        switch (view) {
            case 'login':
                return <Login setUser={setUser} setView={setView} />;
            case 'register':
                return <Register setUser={setUser} setView={setView} />;
            case 'dashboard':
                return <Dashboard user={user} setView={setView} setSelectedEvent={setSelectedEvent} />;
            case 'createEvent':
                return <CreateEvent setView={setView} selectedEvent={null} />;
            case 'editEvent':
                return <CreateEvent setView={setView} selectedEvent={selectedEvent} />;
            default:
                return <Login setUser={setUser} setView={setView} />;
        }
    };

    return (
        <div className="App">
            {renderView()}
        </div>
    );
}

export default App;