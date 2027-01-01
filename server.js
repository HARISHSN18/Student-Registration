const express = require('express');

const app = express();
// Temporary storage for student registrations
let students = [];

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Set EJS as view engine
app.set('view engine', 'ejs');

// Serve static files
app.use(express.static('public'));

// Home route
app.get('/', (req, res) => {
    res.render('index');
});

// Handle registration form
app.post('/register', (req, res) => {

    const {
        name,
        email,
        phone,
        age,
        gender,
        course,
        password,
        confirmPassword
    } = req.body;

    // 1. Name validation
    if (!name || name.trim().length < 3) {
        return res.send("Error: Name must contain at least 3 characters.");
    }
    app.get('/students', (req, res) => {

        res.render('students', {
            students: students
        });
    
    });

    // 2. Email validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.send("Error: Please enter a valid email.");
    }

    // 3. Phone validation
    if (!phone || !/^[0-9]{10}$/.test(phone)) {
        return res.send("Error: Please enter a valid 10-digit phone number.");
    }

    // 4. Age validation
    const studentAge = Number(age);

    if (!Number.isInteger(studentAge) || studentAge < 18 || studentAge > 60) {
        return res.send("Error: Age must be between 18 and 60.");
    }

    // 5. Gender validation
    if (!["Male", "Female", "Other"].includes(gender)) {
        return res.send("Error: Please select a valid gender.");
    }

    // 6. Course validation
    const validCourses = [
        "Python Full Stack",
        "Java Full Stack",
        "Web Development"
    ];

    if (!validCourses.includes(course)) {
        return res.send("Error: Please select a valid course.");
    }

    // 7. Password validation
    if (!password || password.length < 8) {
        return res.send("Error: Password must contain at least 8 characters.");
    }

    // 8. Confirm password validation
    if (password !== confirmPassword) {
        return res.send("Error: Passwords do not match.");
    }

    console.log("Student Registration Successful!");

    
    // Store student information temporarily

    const newStudent = {
      id: students.length + 1,
      name,
      email,
      phone,
      age: studentAge,
      gender,
      course
    };

     students.push(newStudent);

     console.log("Student Registered:", newStudent);
     console.log("All Registered Students:", students);
    // Display success page

    res.render('success', {
        name,
        email,
        phone,
        age: studentAge,
        gender,
        course
    });

});
// Start server
app.listen(3001, () => {
    console.log('Server running at http://localhost:3001');
});