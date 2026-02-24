-- Seed admin user (password: admin123, bcrypt hash)
INSERT INTO users (email, password_hash, name, role)
VALUES ('admin@dlverify.gov.in', '$2a$10$rQEY7GBf6GSB.OZYQ1Enue3P3Z8fR0VGxV8QxCFqh2lGj5LqJh8G6', 'System Administrator', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Seed sample driving licenses
INSERT INTO driving_licenses (dl_number, holder_name, father_name, date_of_birth, address, issue_date, expiry_date, blood_group, vehicle_classes, status, issuing_authority, state)
VALUES
  ('DL-1420110012345', 'Rajesh Kumar Sharma', 'Suresh Kumar Sharma', '1985-03-15', '45 Rajendra Nagar, New Delhi - 110060', '2015-06-20', '2035-06-19', 'B+', 'LMV,MCWG', 'active', 'RTO Central Delhi', 'Delhi'),
  ('MH-0220090054321', 'Priya Anil Deshmukh', 'Anil Vasant Deshmukh', '1990-08-22', '12 Shivaji Park, Dadar, Mumbai - 400028', '2018-01-10', '2028-01-09', 'A+', 'LMV', 'active', 'RTO Dadar Mumbai', 'Maharashtra'),
  ('KA-0120180098765', 'Venkatesh Murthy', 'Raghunath Murthy', '1978-11-05', '88 Jayanagar, Bangalore - 560041', '2018-04-15', '2024-04-14', 'O+', 'LMV,MCWG,HMV', 'expired', 'RTO Jayanagar Bangalore', 'Karnataka'),
  ('TN-0920170034567', 'Lakshmi Narayanan', 'K Narayanan', '1992-02-28', '56 Anna Nagar, Chennai - 600040', '2017-09-12', '2037-09-11', 'AB+', 'LMV', 'active', 'RTO Anna Nagar Chennai', 'Tamil Nadu'),
  ('UP-6520160078901', 'Amit Singh Yadav', 'Ramesh Singh Yadav', '1988-07-10', '23 Hazratganj, Lucknow - 226001', '2016-03-25', '2026-03-24', 'B-', 'LMV,MCWG', 'suspended', 'RTO Lucknow Central', 'Uttar Pradesh'),
  ('RJ-1420200011223', 'Sunita Devi Rathore', 'Late Bhagwan Singh', '1995-12-01', '78 MI Road, Jaipur - 302001', '2020-07-18', '2040-07-17', 'O-', 'LMV', 'active', 'RTO Jaipur Central', 'Rajasthan'),
  ('GJ-0120140044556', 'Mehul Patel', 'Jayesh Patel', '1982-04-18', '34 CG Road, Ahmedabad - 380006', '2014-11-30', '2024-11-29', 'A-', 'LMV,HMV,TRANS', 'expired', 'RTO Ahmedabad', 'Gujarat'),
  ('WB-0620190022334', 'Debashis Banerjee', 'Arun Banerjee', '1991-09-14', '67 Salt Lake, Kolkata - 700091', '2019-02-20', '2039-02-19', 'B+', 'LMV,MCWG', 'active', 'RTO Salt Lake Kolkata', 'West Bengal'),
  ('KL-0720210033445', 'Sreelatha Menon', 'P K Menon', '1997-06-25', '12 MG Road, Kochi - 682011', '2021-08-05', '2041-08-04', 'A+', 'LMV', 'active', 'RTO Ernakulam', 'Kerala'),
  ('MP-0920150055667', 'Rahul Jain', 'Sunil Jain', '1986-01-30', '45 New Market, Bhopal - 462001', '2015-12-10', '2025-12-09', 'O+', 'LMV,MCWG', 'revoked', 'RTO Bhopal', 'Madhya Pradesh'),
  ('AP-2820180066778', 'Srinivas Reddy', 'Venkat Reddy', '1993-05-12', '89 Jubilee Hills, Hyderabad - 500033', '2018-06-22', '2038-06-21', 'AB-', 'LMV', 'active', 'RTO Jubilee Hills', 'Andhra Pradesh'),
  ('HR-0620190077889', 'Parveen Kaur', 'Gurbachan Singh', '1989-10-08', '56 Sector 17, Chandigarh - 160017', '2019-05-15', '2039-05-14', 'B+', 'LMV,MCWG', 'active', 'RTO Chandigarh', 'Haryana')
ON CONFLICT (dl_number) DO NOTHING;
