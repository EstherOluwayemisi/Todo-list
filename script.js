const todoList = document.getElementById('Todo-list');
const listContanier = document.getElementById('list-contanier')
let li = document.createElement('li');
Todo= todoList.value;
listContanier.appendChild(li);

// function addTask(){
//     if (todoList.value ===''){
//         alert("You must write something")
//     }
//     else{
//         let li = document.createElement("li")
//         li.innerHTML = todoList.value;
//         listContanier.appendChild(li);
//     }
// }

// const todoList = document.querySelector('.todo-list')
// const input = document.querySelector('#Todo-list')