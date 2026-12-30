const EventEmitter = require('events');

const attendance = new EventEmitter();

attendance.on('studentAbsent', (name, rollNo) => {
    console.log("Student Absent");
    console.log("Name:", name);
    console.log("Roll Number:", rollNo);
    console.log("Notification: Student is absent today.");
});

attendance.emit('studentAbsent', 'Rahul', 25);