# Tech Savvy Rides - MongoDB Integration

This project now includes a complete MongoDB backend for storing and managing ride requests. The system allows you to create new rides, assign drivers, and track ride status in real-time.

## Features

- ✅ **MongoDB Database Integration** - All ride data is stored in MongoDB
- ✅ **Real-time Dashboard Updates** - Dashboard stats and tables update automatically
- ✅ **Ride Creation** - Create new ride requests with full details
- ✅ **Driver Assignment** - Assign drivers to pending rides
- ✅ **Status Tracking** - Track ride status (pending, assigned, completed, cancelled)
- ✅ **RESTful API** - Complete backend API for all operations

## Prerequisites

Before running this application, you need to have the following installed:

1. **Node.js** (version 14 or higher)
2. **MongoDB** (version 4.4 or higher)
3. **npm** (comes with Node.js)

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. MongoDB Setup

Make sure MongoDB is running on your system:

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**macOS/Linux:**
```bash
# Start MongoDB service
sudo systemctl start mongod
```

### 3. Environment Configuration

The application uses a `config.env` file for configuration. It's already set up with default values:

```
MONGODB_URI=mongodb://localhost:27017/techsavvy_rides
PORT=3001
```

### 4. Start the Backend Server

```bash
# Start the server
npm start

# Or for development with auto-restart
npm run dev
```

You should see:
```
Server is running on port 3001
Connected to MongoDB successfully!
```

### 5. Open the Frontend

Open `index.html` in your web browser. The dashboard will automatically connect to the MongoDB backend.

## API Endpoints

The backend provides the following REST API endpoints:

### Rides
- `GET /api/rides` - Get all rides
- `GET /api/rides/status/:status` - Get rides by status
- `POST /api/rides` - Create new ride
- `PATCH /api/rides/:id/status` - Update ride status
- `PATCH /api/rides/:id/assign` - Assign driver to ride
- `DELETE /api/rides/:id` - Delete ride

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## How to Use

### 1. Create a New Ride

1. Click the "New Ride" button on the dashboard
2. Fill in the ride details:
   - Select a client
   - Enter pickup location and destination
   - Set pickup date and time
   - Add special instructions (optional)
   - Select mobility aids (if needed)
3. Click "Create Ride"
4. The ride will be saved to MongoDB and appear in the "Pending Ride Requests" table

### 2. Assign a Driver

1. Click the "Assign" button next to any pending ride
2. Select a driver from the dropdown
3. Click "Assign Driver"
4. The ride status will change to "assigned" and move to the "Active Rides" table

### 3. View Dashboard Stats

The dashboard automatically displays:
- Total rides today
- Pending rides count
- Active drivers count
- Completed rides count

## Database Schema

### Ride Document Structure

```javascript
{
  _id: ObjectId,
  client: String,
  pickupLocation: String,
  destination: String,
  pickupDate: Date,
  pickupTime: String,
  specialInstructions: String,
  mobilityAids: [String],
  status: String, // 'pending', 'assigned', 'in-progress', 'completed', 'cancelled'
  assignedDriver: String,
  createdAt: Date
}
```

## Troubleshooting

### Common Issues

1. **"Error loading dashboard data"**
   - Make sure MongoDB is running
   - Check if the server is running on port 3001
   - Verify the connection string in `config.env`

2. **"MongoDB connection error"**
   - Ensure MongoDB is installed and running
   - Check if the database name is correct
   - Verify network connectivity

3. **CORS errors**
   - The server includes CORS middleware
   - If you're still getting CORS errors, check your browser console

### Database Reset

To start with a clean database:

```bash
# Connect to MongoDB shell
mongosh

# Switch to the database
use techsavvy_rides

# Drop all collections
db.dropDatabase()

# Exit
exit
```

## Development

### Adding New Features

1. **New API Endpoints**: Add routes in `server.js`
2. **Database Schema Changes**: Update the Mongoose schema
3. **Frontend Updates**: Modify the JavaScript in HTML files

### File Structure

```
├── server.js              # Main backend server
├── package.json           # Dependencies and scripts
├── config.env             # Environment configuration
├── index.html             # Dashboard with MongoDB integration
├── login.html             # Login page
├── clients.html           # Clients management
├── drivers.html           # Drivers management
├── rides.html             # Ride requests
├── schedule.html          # Schedule view
├── reports.html           # Reports and analytics
└── settings.html          # System settings
```

## Security Notes

This is a development setup. For production:

1. Use environment variables for sensitive data
2. Implement proper authentication
3. Add input validation and sanitization
4. Use HTTPS
5. Implement rate limiting
6. Add proper error handling

## Support

If you encounter any issues:

1. Check the browser console for JavaScript errors
2. Check the server console for backend errors
3. Verify MongoDB is running and accessible
4. Ensure all dependencies are installed

The system is now fully functional with MongoDB integration!