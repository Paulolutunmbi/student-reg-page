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
          <thead class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">S/N</th>
              <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Name</th>
              <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Gender</th>
              <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Email</th>
              <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Matric no.</th>
              <th class="px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">`;

        for (let i = 0; i < studentNames.length; i++) { 
          const rowClass = i % 2 === 0 ? 'bg-gray-50' : 'bg-white';
          table.innerHTML += `
            <tr class="${rowClass} hover:bg-blue-50 transition duration-150">
              <td class="px-6 py-4 text-sm text-gray-700 font-medium">${i + 1}</td>
              <td class="px-6 py-4 text-sm text-gray-800 font-medium">${studentNames[i].firstName} ${studentNames[i].lastName}</td>
              <td class="px-6 py-4 text-sm text-gray-700 capitalize">${studentNames[i].gender}</td>
              <td class="px-6 py-4 text-sm text-gray-600">${studentNames[i].email}</td>
              <td class="px-6 py-4 text-sm text-gray-700 font-mono">${studentNames[i].matric}</td>
              <td class="px-6 py-4 text-center">
                <img
                  src="delete-symbol.svg"
                  alt="Delete"
                  class="inline-block w-5 h-5 cursor-pointer hover:scale-110 transition transform duration-200 opacity-70 hover:opacity-100"
                  onclick="showDeleteOptions(${i})"
                />
              </td>
            </tr>`;
        } 
        
        table.innerHTML += `</tbody>`;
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
