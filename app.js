const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, 'data', 'students.txt');

function readStudents() {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');

    return JSON.parse(data);
  } catch (error) {
    console.log('Error reading students file:', error.message);

    return [];
  }
}

function saveStudents(students) {
  try {
    fs.writeFileSync(
      filePath,
      JSON.stringify(students, null, 2)
    );

    return true;
  } catch (error) {
    console.log('Error saving students:', error.message);

    return false;
  }
}

function createStudent(name, age, course) {
  const students = readStudents();

  const newStudent = {
    id: students.length > 0
      ? students[students.length - 1].id + 1
      : 1,

    name,
    age,
    course,
  };

  students.push(newStudent);

  const saved = saveStudents(students);

  if (saved) {
    console.log('\nStudent created successfully!');
    console.log(newStudent);
  }
}

function getStudents() {
  const students = readStudents();

  if (students.length === 0) {
    console.log('\nNo students found.');
    return;
  }

  console.log('\n===== Students =====');

  students.forEach((student) => {
    console.log(`
ID: ${student.id}
Name: ${student.name}
Age: ${student.age}
Course: ${student.course}
---------------------
`);
  });
}

function getStudent(id) {
  const students = readStudents();

  const student = students.find(
    (student) => student.id === id
  );

  if (!student) {
    console.log('\nStudent not found.');
    return;
  }

  console.log('\n===== Student =====');

  console.log(`
ID: ${student.id}
Name: ${student.name}
Age: ${student.age}
Course: ${student.course}
`);
}

function updateStudent(id, name, age, course) {
  const students = readStudents();

  const student = students.find(
    (student) => student.id === id
  );

  if (!student) {
    console.log('\nStudent not found.');
    return;
  }

  student.name = name;
  student.age = age;
  student.course = course;

  const saved = saveStudents(students);

  if (saved) {
    console.log('\nStudent updated successfully!');
    console.log(student);
  }
}


function deleteStudent(id) {
  const students = readStudents();

  const studentExists = students.some(
    (student) => student.id === id
  );

  if (!studentExists) {
    console.log('\nStudent not found.');
    return;
  }

  const updatedStudents = students.filter(
    (student) => student.id !== id
  );

  const saved = saveStudents(updatedStudents);

  if (saved) {
    console.log('\nStudent deleted successfully!');
  }
}


const command = process.argv[2];

switch (command) {


  case 'create': {
    const name = process.argv[3];
    const age = Number(process.argv[4]);
    const course = process.argv[5];

    if (!name || !age || !course) {
      console.log(
        '\nUsage: npm start create <name> <age> <course>'
      );
      break;
    }

    createStudent(name, age, course);

    break;
  }

    case 'list': {

    getStudents();

    break;
  }

  
  case 'get': {

    const id = Number(process.argv[3]);

    if (!id) {
      console.log(
        '\nUsage: npm start get <id>'
      );
      break;
    }

    getStudent(id);

    break;
  }


    case 'update': {

    const id = Number(process.argv[3]);
    const name = process.argv[4];
    const age = Number(process.argv[5]);
    const course = process.argv[6];

    if (!id || !name || !age || !course) {
      console.log(
        '\nUsage: npm start update <id> <name> <age> <course>'
      );
      break;
    }

    updateStudent(
      id,
      name,
      age,
      course
    );

    break;
  }


   case 'delete': {

    const id = Number(process.argv[3]);

    if (!id) {
      console.log(
        '\nUsage: npm start delete <id>'
      );
      break;
    }

    deleteStudent(id);

    break;
  }

  
  default:

    console.log(`
        Available commands:

Create:
npm start create <name> <age> <course>

List:
npm start list

Get:
npm start get <id>

Update:
npm start update <id> <name> <age> <course>

Delete:
npm start delete <id>
`);
}