let todoList = JSON.parse(localStorage.getItem("todoList")) || [
  { item: "Walk up early", dueDate: "27/06/2026" },
];
displayItems();

function saveToLocalStorage() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let dateElement = document.querySelector("#todo-date");
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;
  todoList.push({ item: todoItem, dueDate: todoDate });

  saveToLocalStorage();

  inputElement.value = "";
  dateElement.value = "";
  displayItems();
}

function displayItems() {
  let containerElement = document.querySelector(".todo-container");
  let newHTML = "";
  for (let i = 0; i < todoList.length; i++) {
    newHTML += `
        <span>${todoList[i].item}</span>
        <span>${todoList[i].dueDate}</span>
        <button class="btn-delete" onclick="todoList.splice(${i}, 1);
        saveToLocalStorage();
        displayItems();">Delete</button>
      `;
  }
  containerElement.innerHTML = newHTML;
}

// function displayItems(){
//   let displayElement = document.querySelector('#todo-Items');
//   displayElement.innerText = '';
//   for(let i = 0; i<todoList.length; i++){
//     displayElement.innerText = displayElement.innerText + "\n" + todoList[i];
//   }
// }
