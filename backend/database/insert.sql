insert into users (name, email, password, location, history)
values 
('ahmed', 'ahmed@gmail.com', 'ahmed', '2025-10-10 08:00:00', '2025-10-10'),
('mohamed', 'mohamed@gmail.com', 'mohamed', '2025-10-10 08:00:00', '2025-10-10'),
('ali', 'ali@gmail.com', 'ali', '2025-10-10 08:00:00', '2025-10-10'),
('sayed', 'sayed@gmail.com', 'sayed', '2025-10-10 08:00:00', '2025-10-10'),
('hassan', 'hassan@gmail.com', 'hassan', '2025-10-10 08:00:00', '2025-10-10');


insert into missions (title, description, status, created_at, missionDate) 
values
('mission 1', 'description 1', 'pending', '2025-10-10 08:00:00', '2025-10-10'),
('mission 2', 'description 2', 'pending', '2025-10-10 08:00:00', '2025-10-10'),
('mission 3', 'description 3', 'pending', '2025-10-10 08:00:00', '2025-10-10'),
('mission 4', 'description 4', 'pending', '2025-10-10 08:00:00', '2025-10-10'),
('mission 5', 'description 5', 'pending', '2025-10-10 08:00:00', '2025-10-10');


insert into attandance (user_id, mession_id, check_in, check_out, status)
values 
(1, 1, '2025-10-10 08:00:00', '2025-10-10 16:00:00', 'present'),
(2, 2, '2025-10-10 08:00:00', '2025-10-10 16:00:00', 'present'),
(3, 3, '2025-10-10 08:00:00', '2025-10-10 16:00:00', 'present'),
(4, 4, '2025-10-10 08:00:00', '2025-10-10 16:00:00', 'present'),
(5, 5, '2025-10-10 08:00:00', '2025-10-10 16:00:00', 'present');



