CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    location VARCHAR(255),
    history TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date date
);
create table if not exists missions (
    id integer primary key autoincrement,
    title varchar(255),
    description text,
    status varchar(255),
    officerName varchar(255),
    missionLocation varchar(255),
    missionDate date,
    missionTime varchar(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
Create table if not exists attandance(
    id integer primary key autoincrement,
    user_id integer,
    mession_id integer,
    check_in TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    check_out TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status varchar(255),
    foreign key (user_id) references users(id),
    foreign key (mession_id) references missions(id)
);
-- SELECT * FROM users ;
-- SELECT COUNT(*) 
-- FROM missions
-- WHERE user_id = ?;
-- SELECT COUNT(*)
-- FROM missions
-- WHERE user_id = ?
-- AND mession_id = ?;
-- drop table if exists users;