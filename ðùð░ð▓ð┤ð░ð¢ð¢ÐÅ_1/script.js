// Завдання 1.1
// Об'єкт student з властивостями name, age, gender
const student = {
  name: "Олена",
  age: 20,
  gender: "жінка"
};

const { name: studentName, age: studentAge, gender: studentGender } = student;

console.log(studentName, studentAge, studentGender);
document.getElementById("result1").textContent =
  `Ім'я: ${studentName}, вік: ${studentAge}, стать: ${studentGender}`;


// Завдання 1.2
// Об'єкт car з вкладеним об'єктом engine
const car = {
  brand: "Toyota",
  model: "Corolla",
  engine: {
    cylinders: 4,
    horsepower: 150
  }
};

const { engine: { cylinders: engineCylinders, horsepower: engineHorsepower } } = car;

console.log(engineCylinders, engineHorsepower);
document.getElementById("result2").textContent =
  `Кількість циліндрів: ${engineCylinders}, потужність: ${engineHorsepower} к.с.`;


// Завдання 1.3
// Об'єкт book з властивостями title та author
const book = {
  title: "Кобзар",
  author: "Тарас Шевченко"
};

const { title: bookTitle, author: bookAuthor } = book;

console.log(bookTitle, bookAuthor);
document.getElementById("result3").textContent =
  `Книга "${bookTitle}", автор: ${bookAuthor}`;
