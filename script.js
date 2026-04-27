// LOGIN PROTECTION
if (window.location.pathname.endsWith("index.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

// LOGIN
function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (
        (user === "admin" && pass === "1234") ||
        (user === "rahul" && pass === "1111") ||
        (user === "neha" && pass === "2222")
    ) {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("currentUser", user);

        window.location.href = "index.html";
    } else {
        document.getElementById("msg").innerText = "Invalid Login!";
    }
}

// LOGOUT
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// DASHBOARD SWITCH
function showSection(section) {
    document.getElementById("addSection").style.display = "none";
    document.getElementById("viewSection").style.display = "none";

    if (section === "add") {
        document.getElementById("addSection").style.display = "block";
    } else {
        document.getElementById("viewSection").style.display = "block";
    }
}

// WELCOME USER
window.onload = function () {
    displayStudents();

    let user = localStorage.getItem("currentUser");
    if (user) {
        document.getElementById("welcome").innerText = "Hi, " + user;
    }
};

// ADD
function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({ name, roll, course });

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

// DISPLAY
function displayStudents() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let table = document.getElementById("studentList");

    table.innerHTML = "";

    students.forEach((s, i) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.roll}</td>
            <td>${s.course}</td>
            <td>
                <button onclick="deleteStudent(${i})">Delete</button>
                <button onclick="editStudent(${i})">Edit</button>
            </td>
        </tr>
        `;
    });
}

// DELETE
function deleteStudent(i) {
    let students = JSON.parse(localStorage.getItem("students"));
    students.splice(i, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

// EDIT
function editStudent(i) {
    let students = JSON.parse(localStorage.getItem("students"));

    document.getElementById("name").value = students[i].name;
    document.getElementById("roll").value = students[i].roll;
    document.getElementById("course").value = students[i].course;

    deleteStudent(i);
}

// SEARCH
function searchStudent() {
    let filter = document.getElementById("search").value.toUpperCase();
    let rows = document.querySelectorAll("#studentList tr");

    rows.forEach(row => {
        row.style.display = row.innerText.toUpperCase().includes(filter) ? "" : "none";
    });
}