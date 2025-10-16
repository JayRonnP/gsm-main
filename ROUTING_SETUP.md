# 🗺️ Evacuation Center Routing System - Setup Guide

## Quick Setup (3 Steps)

### Step 1: Insert Data into Database

**Option A: Using phpMyAdmin (Recommended)**
1. Open: `http://localhost/phpmyadmin`
2. Select database: `gsm_db_merged`
3. Click **SQL** tab
4. Copy and paste from: `backend3/insert_evacuation_centers.sql`
5. Click **Go**
6. ✅ You should see "16 rows inserted"

**Option B: Direct SQL**
```sql
INSERT INTO evacuation_center (lat, lng, capacity, status) VALUES
(14.65960000, 120.97710000, 500, 'Available'),
(14.65200000, 120.98200000, 300, 'Available'),
(14.75800000, 121.05200000, 400, 'Available'),
(14.75200000, 121.04800000, 600, 'Available'),
(14.76800000, 121.06200000, 250, 'Available'),
(14.67600000, 121.04370000, 800, 'Available'),
(14.71200000, 121.08900000, 350, 'Available'),
(14.68200000, 121.11000000, 450, 'Available'),
(14.66200000, 120.95700000, 500, 'Available'),
(14.65800000, 120.96200000, 300, 'Available'),
(14.69800000, 120.97200000, 1000, 'Available'),
(14.70200000, 120.96800000, 350, 'Available'),
(14.63300000, 121.10200000, 700, 'Available'),
(14.62800000, 121.09800000, 400, 'Available'),
(14.59950000, 120.98420000, 600, 'Available'),
(14.56800000, 120.99400000, 800, 'Available');
```

### Step 2: Verify API Works
Open in browser:
```
http://localhost/backend3/api/nearest_evacuation.php
```

You should see JSON with all 16 centers.

### Step 3: Test on Map
1. Go to your HES Map module
2. Click **"Find Route"** button (green button)
3. Allow location access
4. See your location (blue marker) and route (green line)!

---

## 🎯 How It Works

### User Flow:
1. **Click "Find Route"** → Gets your GPS location
2. **Calculates distances** → Uses Haversine formula
3. **Shows nearest center** → Gold marker
4. **Draws route** → Green dashed line
5. **Displays info** → Distance & walking time

### Map Markers:
- 🔵 **Blue** = Your location
- 🟢 **Green** = Evacuation centers
- 🟡 **Gold** = Nearest center
- **Green Line** = Route

---

## 📊 The 16 Locations

| Area | Centers | Coordinates |
|------|---------|-------------|
| Caloocan | 5 | 14.65-14.76, 120.97-121.06 |
| Quezon City | 3 | 14.67-14.71, 121.04-121.11 |
| Malabon | 2 | 14.65-14.66, 120.95-120.96 |
| Valenzuela | 2 | 14.69-14.70, 120.96-120.97 |
| Marikina | 2 | 14.62-14.63, 121.09-121.10 |
| Manila | 2 | 14.56-14.59, 120.98-120.99 |

---

## ✅ Verify Everything Works

### Check Database:
```sql
SELECT COUNT(*) FROM evacuation_center;
-- Should return: 16
```

### Test API:
```
http://localhost/backend3/api/nearest_evacuation.php?userLat=14.6596&userLng=120.9771
```

Should return nearest centers with distances.

### Test Map:
1. Open HES Map
2. Click "Find Route"
3. Allow location
4. See blue marker (you) + green markers (centers) + route line

---

## 🔧 Troubleshooting

### "Permission denied" for location
- Enable location services in browser settings
- Use HTTPS or localhost (required for geolocation)

### No markers showing
- Check browser console for errors
- Verify data inserted: `SELECT * FROM evacuation_center;`
- Check API works: visit `/backend3/api/nearest_evacuation.php`

### Route not displaying
- Make sure you clicked "Find Route" button
- Check that location permission was granted
- Verify API returns data with distances

---

## 🚀 Features

✅ Real-time GPS location  
✅ Haversine distance calculation  
✅ Automatic nearest center detection  
✅ Visual route display  
✅ Walking time estimation (5 km/h)  
✅ Color-coded markers  
✅ Interactive popups  
✅ Clear route button  

---

## 📱 Browser Requirements

- ✅ Chrome 5+
- ✅ Firefox 3.5+
- ✅ Safari 5+
- ✅ Edge 12+
- ⚠️ Requires HTTPS (or localhost for development)

---

## 🎉 You're Done!

Just insert the data and click "Find Route" on the map! 🗺️
