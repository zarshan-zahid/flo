function studentSystem() {

    var totalStudents = 4;

    for (var i = 1; i <= totalStudents; i++) {

        var name = prompt("Student  " + i + " ka name enter karo:");
        var roll = prompt("Student " + i + " ka roll number enter karo:");

        var sub1 = +prompt("English marks:");
        var sub2 = +prompt("Math marks:");
        var sub3 = +prompt("Science marks:");

        var total = sub1 + sub2 + sub3;
        var percentage = (total / 300) * 100;

        var grade;

        
        if (percentage >= 80 && percentage <= 100) {
            grade = "A+";
        }
        else if (percentage >= 70 && percentage < 80) {
            grade = "A";
        }
        else if (percentage >= 60 && percentage < 70) {
            grade = "B";
        }
        else if (percentage >= 50 && percentage < 60) {
            grade = "C";
        }
        else if (percentage >= 40 && percentage < 50) {
            grade = "D";
        }
        else if (percentage < 40 && percentage >= 0) {
            grade = "Fail ❌";
        }
        else {
            grade = "Invalid Marks";
        }

        console.log("------ Student Detail ------");
        console.log("Name: " + name);
        console.log("Roll No: " + roll);
        console.log("Total Marks: " + total);
        console.log("Percentage: " + percentage.toFixed(2) + "%");
        console.log("Grade: " + grade);
        console.log("----------------------------");
    }
}

studentSystem();