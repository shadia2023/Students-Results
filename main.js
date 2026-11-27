// ==========================================
// ResultHub - Student Results Management
// ==========================================

// 1. STUDENT CLASS
class Student {

    static nextId = 1;

    #sub1;
    #sub2;
    #sub3;
    #attendance;

    constructor(name, sub1, sub2, sub3, attendance) {

        if (typeof name !== "string"  name.trim() === "") {
            throw new Error("Please enter a valid student name.");
        }

        this.name = name.trim();

        this.setSub1(sub1);
        this.setSub2(sub2);
        this.setSub3(sub3);
        this.setAttendance(attendance);

        this.id = Student.nextId++;
    }

    // Validate numbers
    validateNumber(value, fieldName) {

        if (
            typeof value !== "number" 
            !Number.isFinite(value) 
            value < 0 
            value > 100
        ) {
            throw new Error(
                ${fieldName} must be a number between 0 and 100.
            );
        }

        return value;
    }

    // Setters
    setSub1(value) {
        this.#sub1 = this.validateNumber(value, "Subject 1");
    }

    setSub2(value) {
        this.#sub2 = this.validateNumber(value, "Subject 2");
    }

    setSub3(value) {
        this.#sub3 = this.validateNumber(value, "Subject 3");
    }

    setAttendance(value) {
        this.#attendance = this.validateNumber(value, "Attendance");
    }

    // Getters
    getSub1() {
        return this.#sub1;
    }

    getSub2() {
        return this.#sub2;
    }

    getSub3() {
        return this.#sub3;
    }

    getAttendance() {
        return this.#attendance;
    }

    // Calculate average using reduce
    getAverage() {

        const grades = [
            this.#sub1,
            this.#sub2,
            this.#sub3
        ];

        const total = grades.reduce(
            (sum, grade) => sum + grade,
            0
        );

        return total / grades.length;
    }

    // Calculate grade letter
    getGradeLetter() {

        const average = this.getAverage();

        if (average >= 90) {
            return "A";
        } else if (average >= 80) {
            return "B";
        } else if (average >= 70) {
            return "C";
        } else if (average >= 60) {
            return "D";
        } else if (average >= 50) {
            return "E";
        } else {
            return "F";
        }
    }
}


// ==========================================
// 2. DOM ELEMENTS
// ==========================================

const studentNameInput = document.getElementById("studentName");

const sub1Input = document.getElementById("sub1");
const sub2Input = document.getElementById("sub2");
const sub3Input = document.getElementById("sub3");

const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

const totalStudentsElement = document.getElementById("totalStudents");
const classAverageElement = document.getElementById("classAverage");
const registeredStudentsElement = document.getElementById("registeredStudents");


// Check required HTML elements
const requiredElements = [
    studentNameInput,
    sub1Input,
    sub2Input,
    sub3Input,
    attendanceInput,
    addStudentBtn,
    mercyBtn,
    errorBox,
    successBox,
    studentsListBox,
    mercyReportBox
];

if (requiredElements.some(element => element === null)) {

    console.error(
        "ResultHub Error: Some HTML elements are missing. Check your HTML IDs."
    );

} else {

    // ==========================================
    // 3. STUDENTS ARRAY
    // ==========================================

    const studentsList = [];


    // ==========================================
    // 4. MESSAGE FUNCTIONS
    // ==========================================function showError(message) {

        errorBox.textContent = message;
        errorBox.style.display = "block";

        successBox.textContent = "";
        successBox.style.display = "none";
    }

    function showSuccess(message) {

        successBox.textContent = message;
        successBox.style.display = "block";

        errorBox.textContent = "";
        errorBox.style.display = "none";
    }

    function clearMessages() {

        errorBox.textContent = "";
        errorBox.style.display = "none";

        successBox.textContent = "";
        successBox.style.display = "none";
    }


    // ==========================================
    // 5. CLEAR INPUTS
    // ==========================================

    function clearInputs() {

        studentNameInput.value = "";
        sub1Input.value = "";
        sub2Input.value = "";
        sub3Input.value = "";
        attendanceInput.value = "";

        studentNameInput.focus();
    }


    // ==========================================
    // 6. PROTECT HTML FROM USER INPUT
    // ==========================================

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, character => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }


    // ==========================================
    // 7. ADD NEW STUDENT
    // ==========================================

    function addStudent() {

        clearMessages();

        try {

            const name = studentNameInput.value.trim();

            const sub1Value = sub1Input.value.trim();
            const sub2Value = sub2Input.value.trim();
            const sub3Value = sub3Input.value.trim();
            const attendanceValue = attendanceInput.value.trim();

            // Check empty inputs
            if (
                name === "" 
                sub1Value === "" 
                sub2Value === "" 
                sub3Value === "" 
                attendanceValue === ""
            ) {

                throw new Error("Please fill in all student information.");
            }

            // Convert inputs to numbers
            const sub1 = Number(sub1Value);
            const sub2 = Number(sub2Value);
            const sub3 = Number(sub3Value);
            const attendance = Number(attendanceValue);

            // Create student
            const student = new Student(
                name,
                sub1,
                sub2,
                sub3,
                attendance
            );

            // Add student to array
            studentsList.push(student);

            // Update page
            displayStudents();
            updateStatistics();
            showInitialMercyReport();

            // Clear fields
            clearInputs();

            showSuccess(${student.name} has been added successfully!);

            // Console output
            console.log("Student Added Successfully");
            console.log({
                ID: student.id,
                Name: student.name,
                Grades: [sub1, sub2, sub3],
                Attendance: attendance,
                Average: student.getAverage().toFixed(2),
                Grade: student.getGradeLetter()
            });

        } catch (error) {

            showError(error.message);
            console.error("Add Student Error:", error.message);
        }
    }


    // ==========================================
    // 8. DISPLAY STUDENTS
    // ==========================================

    function displayStudents() {

        if (studentsList.length === 0) {

            studentsListBox.innerHTML = `
                <div class="empty-state">
                    <i class="bi bi-people"></i>
                    <p>No students registered yet.</p>
                </div>
            `;

            return;
        }studentsListBox.innerHTML = studentsList.map(student => {

            const average = student.getAverage();

            const isPassed = average >= 50;

            const statusClass = isPassed ? "passed" : "failed";

            const statusText = isPassed ? "Passed" : "Failed";

            return `
                <div class="student-item ${statusClass}">

                    <div class="student-info">

                        <h4>
                            <i class="bi bi-person-circle"></i>
                            ${escapeHTML(student.name)}
                        </h4>

                        <p>Student ID: ${student.id}</p>

                        <p>
                            Grades:
                            ${student.getSub1()} -
                            ${student.getSub2()} -
                            ${student.getSub3()}
                        </p>

                        <p>
                            Attendance: ${student.getAttendance()}%
                        </p>

                    </div>

                    <div class="student-result">

                        <span class="score-pill">
                            Average: ${average.toFixed(2)}%
                        </span>

                        <span class="student-status">
                            ${statusText}
                        </span>

                        <span class="grade">
                            Grade: ${student.getGradeLetter()}
                        </span>

                    </div>

                </div>
            `;

        }).join("");
    }


    // ==========================================
    // 9. UPDATE STATISTICS
    // ==========================================

    function updateStatistics() {

        const total = studentsList.length;

        const classTotal = studentsList.reduce(
            (sum, student) => sum + student.getAverage(),
            0
        );

        const average = total > 0 ? classTotal / total : 0;

        if (totalStudentsElement) {
            totalStudentsElement.textContent = total;
        }

        if (registeredStudentsElement) {
            registeredStudentsElement.textContent = total;
        }

        if (classAverageElement) {
            classAverageElement.textContent = average.toFixed(2) + "%";
        }
    }


    // ==========================================
    // 10. INITIAL MERCY REPORT
    // ==========================================

    function showInitialMercyReport() {

        mercyReportBox.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-award"></i>
                <p>
                    Activate the Mercy Committee to view eligible students.
                </p>
            </div>
        `;
    }


    // ==========================================
    // 11. MERCY COMMITTEE
    // ==========================================

    function activateMercyCommittee() {

        clearMessages();

        if (studentsList.length === 0) {

            showError("Please add students before activating the Mercy Committee.");
            return;
        }

        // Filter students with average from 40 to 49
        const eligibleStudents = studentsList.filter(student => {

            const average = student.getAverage();

            return average >= 40 && average < 50;
        });

        // Add 5 marks using map
        const mercyResults = eligibleStudents.map(student => {

            return {
                student: student,
                oldAverage: student.getAverage(),
                newAverage: student.getAverage() + 5
            };
        });

        // Calculate new class average for all students
        const adjustedAverages = studentsList.map(student => {

            const mercyStudent = mercyResults.find(
                item => item.student.id === student.id
            );

            return mercyStudent
                ? mercyStudent.newAverage
                : student.getAverage();
        });
        })const totalAfterMercy = adjustedAverages.reduce(
            (sum, average) => sum + average,
            0
        );

        const classAverageAfterMercy =
            totalAfterMercy / studentsList.length;


        // Display report
        let studentsHTML = "";

        if (mercyResults.length === 0) {

            studentsHTML = `
                <div class="empty-state">
                    <i class="bi bi-info-circle"></i>
                    <p>No students are eligible for the Mercy Committee.</p>
                </div>
            `;

        } else {

            studentsHTML = mercyResults.map(result => {

                return `
                    <div class="mercy-student">

                        <h4>
                            <i class="bi bi-person-check"></i>
                            ${escapeHTML(result.student.name)}
                        </h4>

                        <p>
                            Previous Average:
                            <strong>${result.oldAverage.toFixed(2)}%</strong>
                        </p>

                        <p>
                            New Average:
                            <strong>${result.newAverage.toFixed(2)}%</strong>
                        </p>

                        <span class="mercy-badge">
                            +5 Marks
                        </span>

                    </div>
                `;

            }).join("");
        }

        mercyReportBox.innerHTML = `

            <div class="report-card">

                <h3>
                    <i class="bi bi-award"></i>
                    Mercy Committee Report
                </h3>

                <div class="report-stat">
                    <span>Eligible Students</span>
                    <strong>${mercyResults.length}</strong>
                </div>

                <div class="report-stat mercy-average">
                    <span>Class Average After Mercy</span>
                    <strong>${classAverageAfterMercy.toFixed(2)}%</strong>
                </div>

                <div class="mercy-students-list">
                    ${studentsHTML}
                </div>

            </div>
        `;

        console.log("Mercy Committee Report");
        console.log("Eligible Students:", mercyResults);
        console.log(
            "Class Average After Mercy:",
            classAverageAfterMercy.toFixed(2)
        );

        showSuccess("Mercy Committee report generated successfully!");
    }


    // ==========================================
    // 12. BUTTON EVENTS
    // ==========================================

    // Add Student Button
    addStudentBtn.addEventListener("click", addStudent);

    // Mercy Committee Button
    mercyBtn.addEventListener("click", activateMercyCommittee);


    // ==========================================
    // 13. INITIAL PAGE SETUP
    // ==========================================

    displayStudents();
    updateStatistics();
    showInitialMercyReport();

    console.log("ResultHub System is Ready!");
}