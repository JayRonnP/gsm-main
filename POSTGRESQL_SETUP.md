# PostgreSQL Connection with Node.js

This project demonstrates how to connect to PostgreSQL using Node.js with the `pg` driver.

## 📋 Prerequisites

1. **PostgreSQL installed and running**
2. **Node.js installed**
3. **Database created**

## 🚀 Quick Setup

### 1. Install PostgreSQL

**Windows:**
- Download from: https://www.postgresql.org/download/windows/
- During installation, remember the password you set for the `postgres` user

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Ubuntu/Debian:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. Create a Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create a database
CREATE DATABASE testdb;

# Exit
\q
```

### 3. Configure Environment

Edit `config.env` with your PostgreSQL credentials:

```env
POSTGRES_HOST=localhost
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_actual_password
POSTGRES_DATABASE=testdb
POSTGRES_PORT=5432
```

### 4. Test the Connection

```bash
# Test basic connection
node test-connection.js

# Start the server
node server.js
```

## 🔧 API Endpoints

Once the server is running, you can test these endpoints:

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Database Info
```bash
curl http://localhost:5000/api/db-info
```

### Get Tables
```bash
curl http://localhost:5000/api/tables
```

### Create Sample Table
```bash
curl -X POST http://localhost:5000/api/create-sample-table
```

### Insert Sample Data
```bash
curl -X POST http://localhost:5000/api/insert-sample-data \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

### Get Users
```bash
curl http://localhost:5000/api/users
```

## 📁 Files Created

- `database.js` - PostgreSQL connection configuration
- `test-connection.js` - Connection testing script
- `server.js` - Express server with API endpoints
- `config.env` - Environment configuration

## 🐛 Troubleshooting

### Common Issues:

1. **Connection refused**
   - Make sure PostgreSQL is running
   - Check if the port (5432) is correct
   - Verify the host is `localhost`

2. **Authentication failed**
   - Check username and password in `config.env`
   - Make sure the user has access to the database

3. **Database does not exist**
   - Create the database: `CREATE DATABASE testdb;`
   - Update `POSTGRES_DATABASE` in `config.env`

4. **Permission denied**
   - Make sure the user has proper permissions
   - Try connecting as `postgres` superuser first

### Test Commands:

```bash
# Test PostgreSQL connection directly
psql -U postgres -d testdb -c "SELECT 1;"

# Check if PostgreSQL is running
# Windows: Check Services
# macOS: brew services list | grep postgresql
# Ubuntu: sudo systemctl status postgresql
```

## 📚 Next Steps

1. **Install PostGIS** for spatial data:
   ```sql
   CREATE EXTENSION IF NOT EXISTS postgis;
   ```

2. **Add more tables** and relationships

3. **Implement authentication** and security

4. **Add data validation** and error handling

5. **Create a frontend** to interact with the API

