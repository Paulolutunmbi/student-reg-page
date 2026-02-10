# Student Registration System

A browser-based student registration page that dynamically generates matriculation numbers for students and stores their information locally.

## What this project demonstrates
- JavaScript form handling and validation
- Dynamic matric number generation with uniqueness
- DOM manipulation to display student information in a table
- Local storage usage to persist data across sessions
- Responsive and modern UI design with Tailwind CSS

## Technologies used
- HTML5
- JavaScript (ES6)
- Tailwind CSS (Browser CDN)
- Local Storage (for data persistence)

## How it works
1. Users fill in the registration form with student details: first name, last name, email, course(s), and gender.
2. On submission:
   - A unique matric number is generated automatically (current year + 5-digit random number).
   - Validation ensures first name contains no numbers, email is valid, and duplicates are prevented.
   - Student information is stored in `localStorage`.
3. Registered students are displayed in a responsive table with the ability to delete entries dynamically.

## Features
- Automatic unique matric number generation
- Real-time validation for inputs
- Persistent storage using localStorage
- Interactive student table with delete functionality
- Responsive and clean UI with Tailwind CSS

## Purpose
This project was built as a practice exercise for web development skills, combining:
- JavaScript logic and validation
- DOM manipulation and dynamic UI updates
- Modern responsive UI design
