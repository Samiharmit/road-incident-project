-- Drop tables if they exist
DROP TABLE IF EXISTS mission_content;
DROP TABLE IF EXISTS personas;
DROP TABLE IF EXISTS team_members;
DROP TABLE IF EXISTS people_incidents;

-- Create mission content table
CREATE TABLE mission_content (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  section_title TEXT NOT NULL,
  section_body TEXT NOT NULL
);

-- Create personas table
CREATE TABLE personas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  user_group TEXT NOT NULL,
  description TEXT NOT NULL,
  needs TEXT NOT NULL,
  goals TEXT NOT NULL
);

-- Create team members table
CREATE TABLE team_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  student_number TEXT NOT NULL
);

-- Create people incidents table
CREATE TABLE people_incidents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ejected_from_vehicle TEXT NOT NULL,
  taken_to_hospital TEXT NOT NULL,
  injury_outcome TEXT NOT NULL,
  person_count INTEGER NOT NULL
);

-- Insert mission content
INSERT INTO mission_content (section_title, section_body) VALUES
('Our Mission', 'Our mission is to present Victorian road incident information in a clear, respectful and useful way. The website focuses on people-related crash outcomes so users can understand injury patterns without needing to read complex government datasets.'),
('Social Challenge', 'Road incidents affect drivers, passengers, pedestrians and the wider community. Many users find road safety data difficult to interpret because it is often technical and spread across different sources. This website helps address that challenge by turning selected road incident data into simple summaries that support safer awareness.'),
('How the Website Can Be Used', 'Users can use this website to explore mission information, understand the target personas and view summarised injury outcome data. The Outcomes and Injuries page allows users to filter records by ejection status, hospitalisation status and injury result to identify patterns in people-related crash outcomes.'),
('Sub-task B Focus', 'This project section focuses on people and injuries sustained. It does not attempt to explain every road incident factor. Instead, it concentrates on injury outcomes, hospital treatment and related person-level crash information to support the Level 1 and Level 2 Sub-task B requirements.');

-- Insert personas
INSERT INTO personas (name, user_group, description, needs, goals) VALUES
('Emily Carter', 'Pedestrian', 'Emily is a university student in Melbourne who often walks to classes, shops and public transport. She wants to understand how road incidents affect pedestrians and what injury outcomes are commonly recorded.', 'Clear information about injury outcomes, hospitalisation and people-related road incident risks.', 'To understand road safety risks in a simple way and make safer everyday travel decisions.'),
('Ethan Tran', 'Learner Driver', 'Ethan is a learner driver who wants to understand road safety risks before developing independent driving habits.', 'Simple road safety information that is easier to understand than technical crash reports.', 'To become more aware of risky situations and improve safe driving behaviour.');

-- Insert team members
INSERT INTO team_members (name, student_number) VALUES
('Nhi Nguyen', 'S4151200'),
('Samiha Rahaman', 'S4232382');

-- Insert people incidents data
INSERT INTO people_incidents (ejected_from_vehicle, taken_to_hospital, injury_outcome, person_count) VALUES
('No', 'No', 'No Injury', 1250),
('No', 'No', 'Minor Injury', 450),
('No', 'Yes', 'Minor Injury', 180),
('No', 'Yes', 'Serious Injury', 290),
('No', 'Yes', 'Fatal Injury', 35),
('Yes', 'Yes', 'Fatal Injury', 22),
('Yes', 'Yes', 'Serious Injury', 54),
('Yes', 'Yes', 'Minor Injury', 15),
('Yes', 'No', 'Minor Injury', 5),
('Yes', 'No', 'No Injury', 2);
