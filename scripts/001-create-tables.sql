-- Create users table for admin/operator login
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'operator',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create driving_licenses table
CREATE TABLE IF NOT EXISTS driving_licenses (
  id SERIAL PRIMARY KEY,
  dl_number VARCHAR(50) UNIQUE NOT NULL,
  holder_name VARCHAR(255) NOT NULL,
  father_name VARCHAR(255),
  date_of_birth DATE NOT NULL,
  address TEXT,
  issue_date DATE NOT NULL,
  expiry_date DATE NOT NULL,
  blood_group VARCHAR(10),
  vehicle_classes TEXT,
  status VARCHAR(20) DEFAULT 'active',
  issuing_authority VARCHAR(255),
  state VARCHAR(100),
  photo_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create verification_history table
CREATE TABLE IF NOT EXISTS verification_history (
  id SERIAL PRIMARY KEY,
  dl_number VARCHAR(50),
  search_type VARCHAR(20),
  search_query TEXT,
  result_found BOOLEAN,
  verified_by INTEGER REFERENCES users(id),
  ip_address VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create indexes for efficient searching
CREATE INDEX IF NOT EXISTS idx_dl_number ON driving_licenses(dl_number);
CREATE INDEX IF NOT EXISTS idx_holder_name ON driving_licenses(holder_name);
CREATE INDEX IF NOT EXISTS idx_dob ON driving_licenses(date_of_birth);
CREATE INDEX IF NOT EXISTS idx_status ON driving_licenses(status);
CREATE INDEX IF NOT EXISTS idx_verification_dl ON verification_history(dl_number);
CREATE INDEX IF NOT EXISTS idx_verification_date ON verification_history(created_at);
