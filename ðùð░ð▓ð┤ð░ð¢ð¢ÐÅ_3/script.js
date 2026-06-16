// Функція переводить першу букву кожного слова рядка у верхній регістр
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const testString = "i like java script";
const result = capitalizeWords(testString);

console.log(result);

document.getElementById("inputStr").textContent = testString;
document.getElementById("outputStr").textContent = result;
