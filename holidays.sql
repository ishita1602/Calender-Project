-- Create the holidays table
CREATE TABLE IF NOT EXISTS holidays (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date DATE NOT NULL
);

-- Insert some sample holidays
INSERT INTO holidays (name, date) VALUES
('New Year''s Day', '2025-01-01'),
('Republic Day', '2025-01-26'),
('Independence Day', '2025-08-15'),
('Christmas', '2025-12-25');

-- Create a user with edit access (run as root)
CREATE USER IF NOT EXISTS 'calendar_user'@'localhost' IDENTIFIED BY 'calendar_pass';
GRANT ALL PRIVILEGES ON calendar_db.holidays TO 'calendar_user'@'localhost';
FLUSH PRIVILEGES;

-- Show all holidays in the holidays table
SELECT * FROM holidays ORDER BY date; 