let students = [];

const studentNameInput = document.getElementById("studentName");

const studentGradeInput = document.getElementById("studentGrade");

const addStudentBtn = document.getElementById("addStudentBtn");

const studentList = document.getElementById("studentList");

const averageGrade = document.getElementById("averageGrade");

addStudentBtn.addEventListener("click", function () {

    const name = studentNameInput.value; 

    const grade = studentGradeInput.value;

    if (name === "" || grade === "") {

        alert("please fill in all fields");

        return;

    }

    if (grade < 0 || grade > 100) {

        alert("Grade must be between 0 and 100");

        return;
         
    }

    const student = { id: Date.now(), name: name, grade: Number(grade)
    };

    students.push(student);

    console.log(students);

    displayStudents();

    calculateAverageGrade();

});

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student) {

        const studentDiv = document.createElement("div");

        studentDiv.classList.add("student-item");

        studentDiv.innerHTML = `
            <span>${student.name} - ${student.grade}</span>

            <button onclick="deleteStudent(${student.id})"> Deleted </button>
        `;

        studentList.appendChild(studentDiv);

    });

}

function calculateAverageGrade() {

    let total = 0;

    students.forEach(function(student) {

        total += student.grade;

    });

    let average = 0;

    if (students.length > 0) {

        average = total / students.length;

    }

    averageGrade.textContent = `Average Grade: ${average.toFixed(2)}`;

}

function deleteStudent(id) {

    students = students.filter(function(student) {

        return student.id !== id;

    });

    displayStudents();

    calculateAverageGrade();

}