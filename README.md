# Digital Public Grievance Redressal System

A Node.js backend API for managing public grievances with Express.js and MySQL.

## Features

- Submit complaints
- View all complaints
- View single complaint by ID
- Update complaint status (Pending, In Progress, Resolved)
- RESTful API design
- Proper error handling
- CORS enabled for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- MySQL (XAMPP recommended)
- npm or yarn

## Installation

1. **Clone or download the project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up the database:**
   - Start XAMPP and ensure MySQL and Apache are running
   - Open phpMyAdmin (http://localhost/phpmyadmin)
   - Import the `database_setup.sql` file or run the SQL commands manually

4. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Create Complaint
```
POST /api/complaints
Content-Type: application/json

{
  "name": "John Doe",
  "phone": "9876543210",
  "category": "Water Supply",
  "description": "No water supply in our area for the past 3 days"
}
```

### Get All Complaints
```
GET /api/complaints
```

### Get Single Complaint
```
GET /api/complaints/:id
```

### Update Complaint Status
```
PUT /api/complaints/:id/status
Content-Type: application/json

{
  "status": "In Progress"
}
```

Valid status values: `Pending`, `In Progress`, `Resolved`

## Database Schema

**Table: complaints**
- `id` (INT, AUTO_INCREMENT, PRIMARY KEY)
- `name` (VARCHAR, NOT NULL)
- `phone` (VARCHAR, NOT NULL)
- `category` (VARCHAR, NOT NULL)
- `description` (TEXT, NOT NULL)
- `status` (VARCHAR, DEFAULT 'Pending')
- `created_at` (TIMESTAMP, DEFAULT CURRENT_TIMESTAMP)

## Project Structure

```
Digital_Public/
├── config/
│   └── database.js          # MySQL connection configuration
├── routes/
│   └── complaints.js        # API routes for complaints
├── node_modules/            # Dependencies
├── database_setup.sql       # Database setup script
├── package.json            # Project configuration
├── server.js               # Main server file
└── README.md               # This file
```

## Error Handling

The API returns consistent JSON responses with proper HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

Example error response:
```json
{
  "success": false,
  "message": "All fields (name, phone, category, description) are required"
}
```

## Frontend Integration

This backend is designed to work with a React frontend. The CORS is enabled to allow cross-origin requests from your frontend application.

## Development

For development with nodemon:
```bash
npm run dev
```

## License

MIT License
