let studentNames = [];
const table = document.getElementById("table");

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(studentNames));
}

function loadStudents() {
  const savedStudents = localStorage.getItem("students");
  if (savedStudents) {
    studentNames = JSON.parse(savedStudents);
    renderTable();
  }
}


function generateMatric() {
  const year = new Date().getFullYear();
  const randomNumber = Math.floor(Math.random() * 11000);
  const lastFiveDigits = String(randomNumber).padStart(5, "0");
  return `${year}0${lastFiveDigits}`;
}

function generateUniqueMatric() {
  let matric;
  let exists;

  do {
    matric = generateMatric();
    exists = studentNames.some(student => student.matric === matric);
  } while (exists);

  return matric;
  }


loadStudents();

function addStudent(event) {
  event.preventDefault();

  let firstName = document.getElementById("firstName").value;
  let lastName = document.getElementById("lastName").value;
  let email = document.getElementById("email").value;

  const nameRegex = /^[A-Za-z]+$/;
  if (!nameRegex.test(firstName)) {
    alert("First name must not contain spaces or numbers");
    return;
  }
  const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
  alert("Invalid email address")
  return;
  }

  const emailExists = studentNames.some(
  student => student.email === email
  );

  if (emailExists) {
    alert("This email is already registered");
    return;
  }

  const gender = document.querySelector('input[name="gender"]:checked').value;
  const matric = generateUniqueMatric();

  const student = {
    firstName,
    lastName,
    email,
    gender,
    matric,
    course
  };
  
  
  studentNames.push(student);
  saveStudents();
  renderTable();

  }

  function renderTable() {
        table.innerHTML = `
          <tr>
            <th>S/N</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Matric no.</th>
            <th>Action</th>
          </tr>`;

        for (let i = 0; i < studentNames.length; i++) { 
          table.innerHTML += `
            <tr>
              <td>${i + 1}</td>
              <td>${studentNames[i].firstName} ${studentNames[i].lastName}</td>
              <td>${studentNames[i].gender}</td>
              <td>${studentNames[i].email}</td>
              <td>${studentNames[i].matric}</td>
              <td>
              <img
              src = "delete-symbol.svg"
              alt = "Delete"
              style="cursor:pointer; width:20px; height:20px;"onclick="showDeleteOptions(${i})"/>
              </td>
            </tr>`;
  } 
  }
  
  function showDeleteOptions(index) {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${studentNames[index].firstName} ${studentNames[index].lastName}?`
    );
    if (confirmDelete) {
      deleteStudent(index);
    }
  }

  function deleteStudent(index) {
    studentNames.splice(index, 1);
    saveStudents();
    renderTable();
  }
