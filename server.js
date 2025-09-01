const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config({ path: './config.env' });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/techsavvy_rides', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
    console.log('Connected to MongoDB successfully!');
});

// Ride Schema
const rideSchema = new mongoose.Schema({
    client: {
        type: String,
        required: true
    },
    pickupLocation: {
        type: String,
        required: true
    },
    destination: {
        type: String,
        required: true
    },
    pickupDate: {
        type: Date,
        required: true
    },
    pickupTime: {
        type: String,
        required: true
    },
    specialInstructions: {
        type: String,
        default: ''
    },
    mobilityAids: [{
        type: String
    }],
    status: {
        type: String,
        enum: ['pending', 'assigned', 'in-progress', 'completed', 'cancelled'],
        default: 'pending'
    },
    assignedDriver: {
        type: String,
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Ride = mongoose.model('Ride', rideSchema);

// Client Schema
const clientSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    zipCode: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    emergencyContact: {
        name: String,
        phone: String,
        relationship: String
    },
    medicalInfo: {
        conditions: [String],
        medications: [String],
        allergies: [String]
    },
    mobilityAids: [String],
    notes: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Client = mongoose.model('Client', clientSchema);

// Driver Schema
const driverSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    zipCode: {
        type: String,
        required: true
    },
    licenseNumber: {
        type: String,
        required: true,
        unique: true
    },
    licenseExpiry: {
        type: Date,
        required: true
    },
    vehicleAssigned: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'on-duty', 'off-duty'],
        default: 'active'
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    totalRides: {
        type: Number,
        default: 0
    },
    onTimeRate: {
        type: Number,
        default: 100,
        min: 0,
        max: 100
    },
    notes: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Driver = mongoose.model('Driver', driverSchema);

// Routes

// Get all rides
app.get('/api/rides', async (req, res) => {
    try {
        const rides = await Ride.find().sort({ createdAt: -1 });
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get rides by status
app.get('/api/rides/status/:status', async (req, res) => {
    try {
        const rides = await Ride.find({ status: req.params.status }).sort({ createdAt: -1 });
        res.json(rides);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new ride
app.post('/api/rides', async (req, res) => {
    try {
        const ride = new Ride(req.body);
        const savedRide = await ride.save();
        res.status(201).json(savedRide);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update ride status
app.patch('/api/rides/:id/status', async (req, res) => {
    try {
        const ride = await Ride.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(ride);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Assign driver to ride
app.patch('/api/rides/:id/assign', async (req, res) => {
    try {
        const updateData = {
            assignedDriver: req.body.driver,
            status: 'assigned'
        };
        
        // Add optional fields if provided
        if (req.body.estimatedTime) {
            updateData.estimatedTime = req.body.estimatedTime;
        }
        if (req.body.notes) {
            updateData.driverNotes = req.body.notes;
        }
        
        const ride = await Ride.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );
        res.json(ride);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Complete ride
app.patch('/api/rides/:id/complete', async (req, res) => {
    try {
        const ride = await Ride.findByIdAndUpdate(
            req.params.id,
            { status: 'completed' },
            { new: true }
        );
        res.json(ride);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Cancel ride
app.patch('/api/rides/:id/cancel', async (req, res) => {
    try {
        const ride = await Ride.findByIdAndUpdate(
            req.params.id,
            { status: 'cancelled' },
            { new: true }
        );
        res.json(ride);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete ride
app.delete('/api/rides/:id', async (req, res) => {
    try {
        await Ride.findByIdAndDelete(req.params.id);
        res.json({ message: 'Ride deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Dashboard stats
app.get('/api/dashboard/stats', async (req, res) => {
    try {
        const totalRides = await Ride.countDocuments();
        const pendingRides = await Ride.countDocuments({ status: 'pending' });
        const assignedRides = await Ride.countDocuments({ status: 'assigned' });
        const completedRides = await Ride.countDocuments({ status: 'completed' });
        
        res.json({
            totalRides,
            pendingRides,
            assignedRides,
            completedRides
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Client Routes

// Get all clients
app.get('/api/clients', async (req, res) => {
    try {
        const clients = await Client.find().sort({ createdAt: -1 });
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get client by ID
app.get('/api/clients/:id', async (req, res) => {
    try {
        const client = await Client.findById(req.params.id);
        if (!client) {
            return res.status(404).json({ message: 'Client not found' });
        }
        res.json(client);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new client
app.post('/api/clients', async (req, res) => {
    try {
        const client = new Client(req.body);
        const savedClient = await client.save();
        res.status(201).json(savedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update client
app.patch('/api/clients/:id', async (req, res) => {
    try {
        const client = await Client.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(client);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete client
app.delete('/api/clients/:id', async (req, res) => {
    try {
        await Client.findByIdAndDelete(req.params.id);
        res.json({ message: 'Client deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update client status
app.patch('/api/clients/:id/status', async (req, res) => {
    try {
        const client = await Client.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(client);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Driver Routes

// Get all drivers
app.get('/api/drivers', async (req, res) => {
    try {
        const drivers = await Driver.find().sort({ createdAt: -1 });
        res.json(drivers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get driver by ID
app.get('/api/drivers/:id', async (req, res) => {
    try {
        const driver = await Driver.findById(req.params.id);
        if (!driver) {
            return res.status(404).json({ message: 'Driver not found' });
        }
        res.json(driver);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create new driver
app.post('/api/drivers', async (req, res) => {
    try {
        const driver = new Driver(req.body);
        const savedDriver = await driver.save();
        res.status(201).json(savedDriver);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update driver
app.patch('/api/drivers/:id', async (req, res) => {
    try {
        const driver = await Driver.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(driver);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete driver
app.delete('/api/drivers/:id', async (req, res) => {
    try {
        await Driver.findByIdAndDelete(req.params.id);
        res.json({ message: 'Driver deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update driver status
app.patch('/api/drivers/:id/status', async (req, res) => {
    try {
        const driver = await Driver.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(driver);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get driver stats for dashboard
app.get('/api/drivers/stats', async (req, res) => {
    try {
        const totalDrivers = await Driver.countDocuments();
        const activeDrivers = await Driver.countDocuments({ status: 'active' });
        const onDutyDrivers = await Driver.countDocuments({ status: 'on-duty' });
        const avgRating = await Driver.aggregate([
            { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ]);
        
        res.json({
            totalDrivers,
            activeDrivers,
            onDutyDrivers,
            averageRating: avgRating.length > 0 ? Math.round(avgRating[0].avgRating * 10) / 10 : 0
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});