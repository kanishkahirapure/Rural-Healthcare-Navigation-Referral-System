-- Run ONCE on an existing database that was created before these columns existed.
-- (A fresh database does not need this: schema.sql already has the columns and seed.sql fills them.)
USE core_db;

ALTER TABLE facilities ADD COLUMN operating_hours VARCHAR(60), ADD COLUMN total_beds INT;
ALTER TABLE doctors ADD COLUMN consultation_fee INT, ADD COLUMN languages VARCHAR(100);

-- Hospital hours/beds and doctor fee/languages (sample data: replace with the real values)
UPDATE facilities SET operating_hours = '9 AM - 4 PM (Mon-Sat)', total_beds = 10 WHERE id = 1;
UPDATE facilities SET operating_hours = '9 AM - 4 PM (Mon-Sat)', total_beds = 6 WHERE id = 2;
UPDATE facilities SET operating_hours = '24 hours', total_beds = 30 WHERE id = 3;
UPDATE facilities SET operating_hours = '10 AM - 6 PM (Mon-Sat)', total_beds = 4 WHERE id = 4;
UPDATE facilities SET operating_hours = '24 hours', total_beds = 100 WHERE id = 5;
UPDATE facilities SET operating_hours = '24 hours', total_beds = 250 WHERE id = 6;
UPDATE facilities SET operating_hours = '24 hours', total_beds = 900 WHERE id = 7;
UPDATE facilities SET operating_hours = '24 hours', total_beds = 600 WHERE id = 8;
UPDATE facilities SET operating_hours = '24 hours', total_beds = 200 WHERE id = 9;
UPDATE facilities SET operating_hours = '24 hours (emergency only)', total_beds = 20 WHERE id = 10;
UPDATE facilities SET operating_hours = '10 AM - 5 PM (Mon-Fri)', total_beds = 4 WHERE id = 11;
UPDATE facilities SET operating_hours = '8 AM - 8 PM', total_beds = 80 WHERE id = 12;
UPDATE doctors SET consultation_fee = 0, languages = 'Marathi, Hindi' WHERE id = 1;
UPDATE doctors SET consultation_fee = 0, languages = 'Marathi, Hindi' WHERE id = 2;
UPDATE doctors SET consultation_fee = 0, languages = 'Marathi, Hindi, English' WHERE id = 3;
UPDATE doctors SET consultation_fee = 200, languages = 'Marathi, Hindi' WHERE id = 4;
UPDATE doctors SET consultation_fee = 20, languages = 'Marathi, Hindi, English' WHERE id = 5;
UPDATE doctors SET consultation_fee = 20, languages = 'Marathi, Hindi, English' WHERE id = 6;
UPDATE doctors SET consultation_fee = 30, languages = 'Marathi, Hindi, English' WHERE id = 7;
UPDATE doctors SET consultation_fee = 30, languages = 'Marathi, Hindi' WHERE id = 8;
UPDATE doctors SET consultation_fee = 50, languages = 'Hindi, English' WHERE id = 9;
UPDATE doctors SET consultation_fee = 50, languages = 'Marathi, Hindi, English' WHERE id = 10;
UPDATE doctors SET consultation_fee = 30, languages = 'Marathi, Hindi, English' WHERE id = 11;
UPDATE doctors SET consultation_fee = 30, languages = 'Marathi, Hindi, English' WHERE id = 12;
UPDATE doctors SET consultation_fee = 20, languages = 'Marathi, Hindi' WHERE id = 13;
UPDATE doctors SET consultation_fee = 20, languages = 'Marathi, Hindi' WHERE id = 14;
UPDATE doctors SET consultation_fee = 0, languages = 'Marathi, Hindi, English' WHERE id = 15;
UPDATE doctors SET consultation_fee = 900, languages = 'Hindi, English' WHERE id = 16;
