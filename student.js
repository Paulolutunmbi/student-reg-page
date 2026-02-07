studentNames = [];
const table = document.getElementById("table");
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

  function generatorMatric() {
  const year = new Date().getFullYear();
  const randomNumber = Math.floor(Math.random() * 11000);
  const lastFiveDigits = String(randomNumber).padStart(5, "0");
  return `${year}0${lastFiveDigits}`;
  }

  const matric = generatorMatric();

  const student = {
    firstName,
    lastName,
    email,
    gender,
    matric
  };
  
  
  studentNames.push(student);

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
          </tr>`;

        for (let i = 0; i < studentNames.length; i++) { 
          table.innerHTML += `
            <tr>
              <td>${i + 1}</td>
              <td>${studentNames[i].firstName} ${studentNames[i].lastName}</td>
              <td>${studentNames[i].gender}</td>
              <td>${studentNames[i].email}</td>
              <td>${studentNames[i].matric}</td>
            </tr>`;

  }
  }