// LOGIN WITH LOADER & SHAKE
function login() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;
  let loader = document.getElementById("loader");
  let box = document.getElementById("loginBox");

  if (u === "admin" && p === "1234") {
    loader.style.display = "block";

    setTimeout(() => {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", u);
      window.location.href = "dashboard.html";
    }, 2000);
  } else {
    box.classList.add("shake");
    setTimeout(() => box.classList.remove("shake"), 400);
    alert("Wrong Username or Password!");
  }
}

// LOGIN PROTECTION
function checkLogin() {
  let isLoggedIn = localStorage.getItem("isLoggedIn");
  if (!isLoggedIn) {
    alert("Please login first!");
    window.location.href = "login.html";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("username");
  window.location.href = "login.html";
}

// WELCOME USER
function showWelcome() {
  let user = localStorage.getItem("username");
  let box = document.getElementById("welcomeUser");
  if (box && user) {
    box.innerText = "Welcome, " + user + " 👋";
  }
}

// STORAGE
let students = JSON.parse(localStorage.getItem("students")) || [];
let records = JSON.parse(localStorage.getItem("records")) || [];

// ADD STUDENT
function addStudent(e) {
  e.preventDefault();
  let name = document.getElementById("studentName").value;
  let roll = document.getElementById("rollNo").value;

  students.push({ name, roll });
  localStorage.setItem("students", JSON.stringify(students));

  alert("Student Added!");
  e.target.reset();
}

// LOAD STUDENTS
function loadStudents() {
  let list = document.getElementById("studentList");
  if (!list) return;

  list.innerHTML = "";
  students.forEach((s, i) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${s.name}</td>
      <td>${s.roll}</td>
      <td>
        <select id="status${i}">
          <option>Present</option>
          <option>Absent</option>
        </select>
      </td>
      <td><button onclick="markAttendance(${i})">Save</button></td>
      <td><button class="delete-btn" onclick="deleteStudent(${i})">Delete</button></td>
    `;
    list.appendChild(row);
  });
}

// MARK ATTENDANCE
function markAttendance(i) {
  let status = document.getElementById("status" + i).value;
  let date = new Date().toLocaleDateString();

  records.push({
    name: students[i].name,
    roll: students[i].roll,
    status,
    date
  });

  localStorage.setItem("records", JSON.stringify(records));
  alert("Attendance Saved!");
}

// DELETE STUDENT
function deleteStudent(index) {
  let roll = students[index].roll;

  if (confirm("Delete student and records?")) {
    students.splice(index, 1);
    records = records.filter(r => r.roll !== roll);

    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("records", JSON.stringify(records));

    loadStudents();
    loadRecords();
  }
}

// LOAD RECORDS
function loadRecords() {
  let list = document.getElementById("recordList");
  if (!list) return;

  list.innerHTML = "";
  records.forEach(r => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${r.name}</td>
      <td>${r.roll}</td>
      <td>${r.status}</td>
      <td>${r.date}</td>
    `;
    list.appendChild(row);
  });
}

// AUTO CALLS
loadStudents();
loadRecords();
showWelcome();
