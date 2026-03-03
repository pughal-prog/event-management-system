const Event = require('../models/Event');
const User = require('../models/User');

// Create Event (Admin only)
exports.createEvent = async (req, res) => {
    try {
        const { title, date, venue, description, totalSeats } = req.body;

        const event = new Event({
            title,
            date,
            venue,
            description,
            totalSeats,
            availableSeats: totalSeats,
            createdBy: req.user.id
        });

        await event.save();
        res.status(201).json({ message: 'Event created successfully', event });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get All Events
exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find().populate('createdBy', 'name email').sort({ date: 1 });
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get Single Event
exports.getEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('registrations.user', 'name email');
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Update Event (Admin only)
exports.updateEvent = async (req, res) => {
    try {
        const { title, date, venue, description, totalSeats } = req.body;
        
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        event.title = title || event.title;
        event.date = date || event.date;
        event.venue = venue || event.venue;
        event.description = description || event.description;
        
        if (totalSeats) {
            const registeredSeats = event.totalSeats - event.availableSeats;
            event.totalSeats = totalSeats;
            event.availableSeats = totalSeats - registeredSeats;
        }

        await event.save();
        res.json({ message: 'Event updated successfully', event });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Delete Event (Admin only)
exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByIdAndDelete(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Register for Event
exports.registerForEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.availableSeats <= 0) {
            return res.status(400).json({ message: 'No seats available' });
        }

        const alreadyRegistered = event.registrations.find(
            reg => reg.user.toString() === req.user.id
        );
        if (alreadyRegistered) {
            return res.status(400).json({ message: 'Already registered for this event' });
        }

        const user = await User.findById(req.user.id);
        
        event.registrations.push({
            user: req.user.id,
            userName: user.name,
            userEmail: user.email,
            confirmed: true
        });
        event.availableSeats -= 1;

        await event.save();
        res.json({ message: 'Registration successful! Confirmation sent.', event });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Cancel Registration
exports.cancelRegistration = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const registrationIndex = event.registrations.findIndex(
            reg => reg.user.toString() === req.user.id
        );

        if (registrationIndex === -1) {
            return res.status(400).json({ message: 'Not registered for this event' });
        }

        event.registrations.splice(registrationIndex, 1);
        event.availableSeats += 1;

        await event.save();
        res.json({ message: 'Registration cancelled successfully', event });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get Dashboard Stats
exports.getDashboardStats = async (req, res) => {
    try {
        const totalEvents = await Event.countDocuments();
        
        const upcomingEvents = await Event.find({ date: { $gte: new Date() } })
            .sort({ date: 1 })
            .limit(5);

        let totalParticipations = 0;
        if (req.user.role === 'admin') {
            const allEvents = await Event.find();
            totalParticipations = allEvents.reduce((sum, event) => sum + event.registrations.length, 0);
        } else {
            const userEvents = await Event.find({ 'registrations.user': req.user.id });
            totalParticipations = userEvents.length;
        }

        res.json({
            totalEvents,
            totalParticipations,
            upcomingEvents
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Get Event Analytics (Admin only)
exports.getEventAnalytics = async (req, res) => {
    try {
        const events = await Event.find().populate('registrations.user', 'name email');
        
        const analytics = events.map(event => ({
            eventId: event._id,
            title: event.title,
            date: event.date,
            venue: event.venue,
            totalSeats: event.totalSeats,
            registeredSeats: event.registrations.length,
            availableSeats: event.availableSeats,
            occupancyRate: ((event.registrations.length / event.totalSeats) * 100).toFixed(2) + '%',
            registrations: event.registrations
        }));

        res.json(analytics);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Download Participant List
exports.downloadParticipants = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('registrations.user', 'name email');
        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        const participants = event.registrations.map((reg, index) => ({
            sno: index + 1,
            name: reg.userName,
            email: reg.userEmail,
            registeredAt: reg.registeredAt,
            confirmed: reg.confirmed ? 'Yes' : 'No'
        }));

        res.json({
            eventTitle: event.title,
            eventDate: event.date,
            venue: event.venue,
            totalRegistrations: participants.length,
            participants
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};