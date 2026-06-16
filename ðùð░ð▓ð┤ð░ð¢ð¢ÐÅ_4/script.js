// Функція перетворює назви CSS-стилів з дефісом у camelCase
function kebabToCamel(str) {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
}

const cssNames = ["font-size", "background-color", "text-align"];

const list = document.getElementById("result");

cssNames.forEach(name => {
  const camelName = kebabToCamel(name);
  console.log(`${name} -> ${camelName}`);

  const li = document.createElement("li");
  li.textContent = `${name} -> ${camelName}`;
  list.appendChild(li);
});
