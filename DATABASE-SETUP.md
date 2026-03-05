# Database Setup Instructions

## Option 1: Using pgAdmin (GUI)
1. Open pgAdmin
2. Right-click "Databases" → Create → Database
3. Name: `pharmahistory`
4. Click Save
5. Right-click `pharmahistory` → Query Tool
6. Open file: `backend\schema.sql`
7. Click Execute (F5)

## Option 2: Using Command Line
1. Open Command Prompt as Administrator
2. Navigate to PostgreSQL bin folder:
   ```
   cd "C:\Program Files\PostgreSQL\15\bin"
   ```
3. Create database:
   ```
   psql -U postgres -c "CREATE DATABASE pharmahistory;"
   ```
4. Run schema:
   ```
   psql -U postgres -d pharmahistory -f "C:\Users\souma\Code\pharmaHistory\backend\schema.sql"
   ```

## Option 3: Using SQL Shell (psql)
1. Open "SQL Shell (psql)" from Start Menu
2. Press Enter for defaults (Server, Database, Port, Username)
3. Enter your postgres password
4. Run:
   ```sql
   CREATE DATABASE pharmahistory;
   \c pharmahistory
   \i 'C:/Users/souma/Code/pharmaHistory/backend/schema.sql'
   ```

## Verify Setup
```sql
\c pharmahistory
\dt
```
Should show: users, prescriptions, medicines tables
