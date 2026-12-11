-- Add company_name to site_settings table
-- Run this if you have an existing database without the company_name setting

INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('company_name', 'TechStrota')
ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`);

-- Update contact_email if empty
UPDATE `site_settings` SET `setting_value` = 'info@techstrota.com' 
WHERE `setting_key` = 'contact_email' AND (`setting_value` = '' OR `setting_value` IS NULL);