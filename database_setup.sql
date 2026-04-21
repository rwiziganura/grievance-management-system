-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS grievance_system;

-- Use the database
USE grievance_system;

-- Create complaints table
CREATE TABLE IF NOT EXISTS complaints (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tracking_id VARCHAR(20) UNIQUE,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(255),
  latitude DOUBLE,
  longitude DOUBLE,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add tracking_id column if table exists (for existing installations)
ALTER TABLE complaints 
ADD COLUMN IF NOT EXISTS tracking_id VARCHAR(20) UNIQUE AFTER id;

-- Add image column if table exists (for existing installations)
ALTER TABLE complaints 
ADD COLUMN IF NOT EXISTS image VARCHAR(255) AFTER description;

-- Add location columns if table exists (for existing installations)
ALTER TABLE complaints 
ADD COLUMN IF NOT EXISTS latitude DOUBLE AFTER image;

ALTER TABLE complaints 
ADD COLUMN IF NOT EXISTS longitude DOUBLE AFTER latitude;

-- Insert sample data (optional)
-- INSERT INTO complaints (name, phone, category, description, status) VALUES
-- ('John Doe', '9876543210', 'Water Supply', 'No water supply in our area for the past 3 days', 'Pending'),
-- ('Jane Smith', '8765432109', 'Road Repair', 'Potholes on main road causing accidents', 'In Progress'),
-- ('Robert Johnson', '7654321098', 'Electricity', 'Frequent power cuts in residential area', 'Resolved');
