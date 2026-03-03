import React, { useState, useEffect } from 'react';
import { createEvent, updateEvent } from '../api';

const CreateEvent = ({ setView, selectedEvent }) => {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        venue: '',
        description: '',
        totalSeats: 100
    });
    const [error, setError] = useState('');

    useEffect(() => {
        if (selectedEvent) {
            setFormData({
                title: selectedEvent.title,
                date: new Date(selectedEvent.date).toISOString().split('T')[0],
                venue: selectedEvent.venue,
                description: selectedEvent.description,
                totalSeats: selectedEvent.totalSeats
            });
        }
    }, [selectedEvent]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedEvent) {
                await updateEvent(selectedEvent._id, formData);
                alert('Event updated successfully');
            } else {
                await createEvent(formData);
                alert('Event created successfully');
            }
            setView('dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Operation failed');
        }
    };

    return (
        <div className="create-event-container">
            <div className="create-event-card">
                <h2>{selectedEvent ? 'Edit Event' : 'Create Event'}</h2>
                {error && <div className="error">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Event Title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                    <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Venue"
                        value={formData.venue}
                        onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                        rows="4"
                    />
                    <input
                        type="number"
                        placeholder="Total Seats"
                        value={formData.totalSeats}
                        onChange={(e) => setFormData({ ...formData, totalSeats: e.target.value })}
                        required
                        min="1"
                    />
                    <div className="button-group">
                        <button type="submit">{selectedEvent ? 'Update' : 'Create'} Event</button>
                        <button type="button" onClick={() => setView('dashboard')} className="btn-secondary">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;