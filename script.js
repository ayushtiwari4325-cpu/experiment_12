const API_URL = "http://localhost:8080/students";

// CREATE
function addStudent() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            email: email
        })
    })
    .then(() => {
        alert("Student added!");
        getStudents();
    });
}

// READ
function getStudents() {
    fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        let table = document.getElementById("studentTable");
        table.innerHTML = "";

        data.forEach(student => {
            let row = `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>
                        <button onclick="deleteStudent(${student.id})">Delete</button>
                    </td>
                </tr>
            `;
            table.innerHTML += row;
        });
    });
}

// DELETE
function deleteStudent(id) {
    fetch(API_URL + "/" + id, {
        method: "DELETE"
    })
    .then(() => {
        alert("Student deleted!");
        getStudents();
    });
}