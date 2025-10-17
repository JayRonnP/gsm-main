# Evacuation Center Routing System - Setup Guide

## Overview
This system allows users to find their current location and get the fastest route to the nearest evacuation center using real-time geolocation and distance calculation.

## Features
- ✅ MySQL database with evacuation center coordinates
- ✅ 16 pre-loaded evacuation centers in Metro Manila (Caloocan area)
- ✅ Real-time user geolocation
- ✅ Distance calculation using Haversine formula
- ✅ Automatic nearest center detection
- ✅ Visual route display on map
- ✅ Walking time estimation
- ✅ Color-coded markers (Blue: User, Green: Evacuation Centers)

## Database Setup

### Step 1: Run the Setup Script
Open your browser and navigate to:
```
http://localhost/backend3/setup_evacuation_db.php
```

This will:
1. Create the `evacuation_centers` table
2. Insert 16 mock evacuation centers with real coordinates
3. Display confirmation with sample data

### Step 2: Verify Database
Check your MySQL database (`gsm_db_merged`) to confirm the table was created:
```sql
SELECT * FROM evacuation_centers;
```

## Database Schema

```sql
CREATE TABLE evacuation_centers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    barangay VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    capacity INT DEFAULT 100,
    status ENUM('Available', 'At Capacity', 'Closed', 'Under Maintenance'),
    contact_number VARCHAR(50),
    facilities TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Mock Data Locations

### Caloocan City (5 centers)
1. **Caloocan City Hall** - 14.6596, 120.9771
2. **Andres Bonifacio Elementary School** - 14.6520, 120.9820
3. **Bagong Silang Covered Court** - 14.7580, 121.0520
4. **University of the East Caloocan** - 14.7520, 121.0480
5. **Tala Leprosarium** - 14.7680, 121.0620

### Nearby Cities (11 centers)
- Quezon City (3 centers)
- Malabon City (2 centers)
- Valenzuela City (2 centers)
- Marikina City (2 centers)
- Manila City (2 centers)

## API Endpoints

### 1. Get All Evacuation Centers
```
GET /backend3/api/hes/evacuation-centers.php
```

**Response:**
```json
{
  "success": true,
  "total": 16,
  "centers": [...]
}
```

### 2. Find Nearest Centers
```
GET /backend3/api/hes/evacuation-centers.php?lat=14.6596&lng=120.9771&limit=5
```

**Response:**
```json
{
  "success": true,
  "user_location": {
    "latitude": 14.6596,
    "longitude": 120.9771
  },
  "nearest_centers": [
    {
      "id": 1,
      "name": "Caloocan City Hall Evacuation Center",
      "distance_km": 0.5,
      "distance_meters": 500,
      "estimated_time_minutes": 6,
      ...
    }
  ]
}
```

### 3. Add New Evacuation Center
```
POST /backend3/api/hes/evacuation-centers.php
Content-Type: application/json

{
  "name": "New Center",
  "address": "123 Street",
  "latitude": 14.6596,
  "longitude": 120.9771,
  "capacity": 200
}
```

## Frontend Usage

### Step 1: Click "Find Nearest Center" Button
Located in the top toolbar of the Hazard Map

### Step 2: Allow Location Access
Browser will prompt for location permission - click "Allow"

### Step 3: View Results
- Your location appears as a **blue marker**
- Evacuation centers appear as **green markers**
- Nearest center is highlighted with distance info
- A **green dashed line** shows the route
- Notification shows distance and estimated walking time

### Step 4: Clear Route (Optional)
Click "Clear Route" button to remove markers and route

## How It Works

### Distance Calculation (Haversine Formula)
```javascript
// Calculates great-circle distance between two coordinates
distance = 2 * R * arcsin(√(sin²(Δlat/2) + cos(lat1) * cos(lat2) * sin²(Δlon/2)))
```

Where:
- R = Earth's radius (6371 km)
- Δlat = difference in latitude
- Δlon = difference in longitude

### Walking Time Estimation
```
Estimated Time = (Distance in km / 5 km/h) * 60 minutes
```
Assumes average walking speed of 5 km/h

## Map Features

### Markers
- 🔵 **Blue Marker** - Your current location
- 🟢 **Green Marker** - Evacuation centers from database
- 🔴 **Red Marker** - Manual hazards
- 🟣 **Purple Marker** - Auto-detected hazards

### Lines
- **Green Dashed Line** - Route to nearest evacuation center
- **Red Dashed Line** - West Valley Fault
- **Blue Polygons** - Flood zones

## Browser Compatibility

### Geolocation Support
- ✅ Chrome 5+
- ✅ Firefox 3.5+
- ✅ Safari 5+
- ✅ Edge 12+
- ✅ Opera 10.6+

### HTTPS Requirement
For security, geolocation requires:
- HTTPS connection (production)
- localhost (development) ✅

## Troubleshooting

### "Location permission denied"
**Solution:** Enable location services in browser settings

### "No evacuation centers found"
**Solution:** Run setup script to populate database

### "Failed to load evacuation centers"
**Solution:** Check that:
1. XAMPP MySQL is running
2. Database `gsm_db_merged` exists
3. API endpoint is accessible

### Route not displaying
**Solution:** 
1. Clear browser cache
2. Check browser console for errors
3. Verify both user location and evacuation centers are loaded

## Testing

### Test with Mock Location
You can test with Caloocan City Hall coordinates:
```javascript
// In browser console
const testLocation = { lat: 14.6596, lng: 120.9771 };
```

### Expected Results
From Caloocan City Hall (14.6596, 120.9771):
- Nearest: Caloocan City Hall (0 km)
- 2nd: Andres Bonifacio ES (~0.9 km)
- 3rd: Malabon Sports Complex (~1.2 km)

## Security Considerations

1. **HTTPS in Production** - Geolocation requires secure connection
2. **API Rate Limiting** - Consider adding rate limits to API
3. **Input Validation** - All coordinates are validated server-side
4. **SQL Injection Protection** - Using prepared statements
5. **CORS** - Configured for localhost:5173 (update for production)

## Future Enhancements

- [ ] Real-time traffic data integration
- [ ] Multiple route options (fastest, shortest, safest)
- [ ] Turn-by-turn directions
- [ ] Public transportation routes
- [ ] Capacity tracking (real-time occupancy)
- [ ] Emergency contact integration
- [ ] SMS/Email notifications
- [ ] Offline map support
- [ ] Multi-language support

## Support

For issues or questions:
1. Check browser console for errors
2. Verify database connection
3. Test API endpoints directly
4. Review server logs (XAMPP error logs)

## Credits

- **Leaflet** - Interactive maps
- **OpenStreetMap** - Map tiles
- **Haversine Formula** - Distance calculation
- **Browser Geolocation API** - User location
