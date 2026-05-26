function addStudent() {
  const name = document.getElementById('name').value;
  const marks = parseInt(document.getElementById('marks').value);

  if (!name || isNaN(marks)) {
    alert('Please enter name and marks!');
    return;
  }

  if (marks < 0 || marks > 100) {
    alert('Marks must be between 0 and 100!');
    return;
  }

  const percentage = marks + '%';
  const result = marks >= 35 ? 'Pass' : 'Fail';
  const resultClass = marks >= 35 ? 'pass' : 'fail';

  const table = document.getElementById('resultTable');
  const row = `<tr>
    <td>${name}</td>
    <td>${marks}/100</td>
    <td>${percentage}</td>
    <td class="${resultClass}">${result}</td>
  </tr>`;

  table.innerHTML += row;
  document.getElementById('name').value = '';
  document.getElementById('marks').value = '';
}