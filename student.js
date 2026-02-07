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


  // const display_students = document.getElementById("display_students");
  // const list = document.getElementById("list");

  // for (let i = 0; i < studentNames.length; i++) {
  //   table.innerHTML += `
  // <tr>
  // <td>${i + 1}</td>
  // <td>${studentNames}</td>
  // <td>${matricNumbers}</td
  // ></tr>`;
  // }

  function addStudent() {
   

    if (studentNames.indexOf(firstName) != -1) {
      alert("Student name already exists");
    } else {
      studentNames.push(firstName);
      table.innerHTML += "";
    }

    table.innerHtml += `<tr>
  <td>${studentNames.length}</td>
  <td>${firstName}</td></tr>`;
  }
}
