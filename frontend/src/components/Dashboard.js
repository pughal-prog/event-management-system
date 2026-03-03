import React, { useState, useEffect } from 'react';
import {
    getDashboardStats,
    getEvents,
    registerForEvent,
    cancelRegistration,
    deleteEvent,
    getEventAnalytics,
    downloadParticipants
} from '../api';

const Dashboard = ({ user, setView, setSelectedEvent }) => {
    const [stats, setStats] = useState({ totalEvents: 0, totalParticipations: 0, upcomingEvents: [] });
    const [events, setEvents] = useState([]);
    const [analytics, setAnalytics] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');

    useEffect(() => {
        loadDashboard();
        loadEvents();
        if (user.role === 'admin') {
            loadAnalytics();
        }
    }, [user.role]);

    const loadDashboard = async () => {
        try {
            const { data } = await getDashboardStats();
            setStats(data);
        } catch (err) {
            console.error(err);
        }
    };

    const loadEvents = async () => {
        try {
            const { data } = await getEvents();
            setEvents(data);
        } catch (err) {
            console.error(err);
        }
    };

    const loadAnalytics = async () => {
        try {
            const { data } = await getEventAnalytics();
            setAnalytics(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRegister = async (eventId) => {
        try {
            await registerForEvent(eventId);
            alert('Registration successful!');
            loadDashboard();
            loadEvents();
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    const handleCancel = async (eventId) => {
        try {
            await cancelRegistration(eventId);
            alert('Registration cancelled');
            loadDashboard();
            loadEvents();
        } catch (err) {
            alert(err.response?.data?.message || 'Cancellation failed');
        }
    };

    const handleDelete = async (eventId) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteEvent(eventId);
                alert('Event deleted');
                loadEvents();
                loadDashboard();
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    const handleDownload = async (eventId) => {
        try {
            const { data } = await downloadParticipants(eventId);
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `participants-${eventId}.json`;
            a.click();
        } catch (err) {
            alert('Download failed');
        }
    };

    const isRegistered = (event) => {
        return event.registrations?.some(reg => reg.user === user.id);
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome, {user.name}</h1>
                <button onClick={() => {
                    localStorage.clear();
                    window.location.reload();
                }}>Logout</button>
            </div>

            <div className="tabs">
                <button
                    className={activeTab === 'dashboard' ? 'active' : ''}
                    onClick={() => setActiveTab('dashboard')}
                >
                    Dashboard
                </button>
                <button
                    className={activeTab === 'events' ? 'active' : ''}
                    onClick={() => setActiveTab('events')}
                >
                    Events
                </button>
                {user.role === 'admin' && (
                    <>
                        <button
                            className={activeTab === 'analytics' ? 'active' : ''}
                            onClick={() => setActiveTab('analytics')}
                        >
                            Analytics
                        </button>
                        <button onClick={() => setView('createEvent')}>Create Event</button>
                    </>
                )}
            </div>

            {activeTab === 'dashboard' && (
                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Events</h3>
                        <p className="stat-number">{stats.totalEvents}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Participations</h3>
                        <p className="stat-number">{stats.totalParticipations}</p>
                    </div>
                    <div className="stat-card full-width">
                        <h3>Upcoming Events</h3>
                        {stats.upcomingEvents.map(event => (
                            <div key={event._id} className="upcoming-event">
                                <strong>{event.title}</strong>
                                <span>{new Date(event.date).toLocaleDateString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'events' && (
                <div className="events-grid">
                    {events.map(event => (
                        <div key={event._id} className="event-card">
                            <h3>{event.title}</h3>
                            <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
                            <p><strong>Venue:</strong> {event.venue}</p>
                            <p>{event.description}</p>
                            <p><strong>Available Seats:</strong> {event.availableSeats}/{event.totalSeats}</p>
                            
                            <div className="event-actions">
                                {user.role === 'student' && (
                                    <>
                                        {isRegistered(event) ? (
                                            <button onClick={() => handleCancel(event._id)} className="btn-danger">
                                                Cancel Registration
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleRegister(event._id)}
                                                disabled={event.availableSeats === 0}
                                            >
                                                Register
                                            </button>
                                        )}
                                    </>
                                )}
                                {user.role === 'admin' && (
                                    <>
                                        <button onClick={() => {
                                            setSelectedEvent(event);
                                            setView('editEvent');
                                        }}>Edit</button>
                                        <button onClick={() => handleDelete(event._id)} className="btn-danger">
                                            Delete
                                        </button>
                                        <button onClick={() => handleDownload(event._id)}>
                                            Download Participants
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'analytics' && user.role === 'admin' && (
                <div className="analytics">
                    <h2>Event Analytics</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Event</th>
                                <th>Date</th>
                                <th>Venue</th>
                                <th>Total Seats</th>
                                <th>Registered</th>
                                <th>Available</th>
                                <th>Occupancy</th>
                            </tr>
                        </thead>
                        <tbody>
                            {analytics.map(event => (
                                <tr key={event.eventId}>
                                    <td>{event.title}</td>
                                    <td>{new Date(event.date).toLocaleDateString()}</td>
                                    <td>{event.venue}</td>
                                    <td>{event.totalSeats}</td>
                                    <td>{event.registeredSeats}</td>
                                    <td>{event.availableSeats}</td>
                                    <td>{event.occupancyRate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Dashboard;