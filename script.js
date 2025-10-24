function calculateGrade() {
    const marks1 = parseFloat(document.getElementById('marks1').value);
    const marks2 = parseFloat(document.getElementById('marks2').value);
    const marks3 = parseFloat(document.getElementById('marks3').value);
    const marks4 = parseFloat(document.getElementById('marks4').value);
    const marks5 = parseFloat(document.getElementById('marks5').value);

    if (isNaN(marks1) || isNaN(marks2) || isNaN(marks3) || isNaN(marks4) || isNaN(marks5) || marks1 < 0 || marks2 < 0 || marks3 < 0 || marks4 < 0 || marks5 < 0) {
        document.getElementById('result').innerHTML = "Please enter valid marks for all subjects.";
        return;
    }

    const totalMarks = marks1 + marks2 + marks3 + marks4 + marks5;
    const averageMarks = totalMarks / 5;
    let grade;

    if (averageMarks >= 90) {
        grade = 'A';
    } else if (averageMarks >= 80) {
        grade = 'B';
    } else if (averageMarks >= 70) {
        grade = 'C';
    } else if (averageMarks >= 60) {
        grade = 'D';
    } else {
        grade = 'F';
    }

    document.getElementById('result').innerHTML = `
        Total Marks: ${totalMarks.toFixed(2)} <br>
        Average Marks: ${averageMarks.toFixed(2)} <br>
        Grade: ${grade}
    `;
}