// Завдання 2.1
const numbers = [1, 2, 3];
const [firstNumber, secondNumber, thirdNumber] = numbers;

console.log(firstNumber, secondNumber, thirdNumber);
document.getElementById("result1").textContent =
  `Перше: ${firstNumber}, друге: ${secondNumber}, третє: ${thirdNumber}`;


// Завдання 2.2
const fruits = ["apple", "orange", "banana"];
const [firstFruit, ...restFruits] = fruits;

console.log(firstFruit, restFruits);
document.getElementById("result2").textContent =
  `Перший фрукт: ${firstFruit}, решта: ${restFruits.join(", ")}`;


// Завдання 2.3
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArray = [...arr1, ...arr2];

console.log(combinedArray);
document.getElementById("result3").textContent =
  `Об'єднаний масив: ${combinedArray.join(", ")}`;
