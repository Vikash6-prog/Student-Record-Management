let students = JSON.parse(localStorage.getItem('students')) || []

function renderTable() {
  const table = document.getElementById('studentTable')
  table.innerHTML = ''
  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.grade}</td>
        <td class="actions">
          <button class="edit" onclick="editStudent(${index})">Edit</button>
          <button class="delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `
    table.innerHTML += row
  })
}

function addStudent() {
  const name = document.getElementById('name').value.trim()
  const roll = document.getElementById('roll').value.trim()
  const grade = document.getElementById('grade').value.trim()
  if (!name || !roll || !grade) return
  students.push({ name, roll, grade })
  localStorage.setItem('students', JSON.stringify(students))
  document.getElementById('name').value = ''
  document.getElementById('roll').value = ''
  document.getElementById('grade').value = ''
  renderTable()
}

function deleteStudent(index) {
  students.splice(index, 1)
  localStorage.setItem('students', JSON.stringify(students))
  renderTable()
}

function editStudent(index) {
  const student = students[index]
  document.getElementById('name').value = student.name
  document.getElementById('roll').value = student.roll
  document.getElementById('grade').value = student.grade
  deleteStudent(index)
}

renderTable()
