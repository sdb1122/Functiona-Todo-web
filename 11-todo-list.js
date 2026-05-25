const todoList = [
  {
    name: "make dinner",
    dueDate: "19-05-2026"
  },
  {
    name: "wash dishes",
    dueDate: "19-05-2026"
  }
];

renderTodoList();

function renderTodoList(){
  let paragraph = "";

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i]; 
    // const name = todoObject.name;
    // const dueDate = todoObject.dueDate;
    const {name , dueDate} = todoObject;
    const html = `
    <div>  ${name} </div>
    <div> ${dueDate}  </div>  
    <button onclick="
      todoList.splice(${i},1);
      renderTodoList(); 
    " class="delete-todo-btn">Delete</button>
   `;
    paragraph += html;
  }
 

  document.querySelector(".js-todo-list").innerHTML = paragraph;

}


function addTodo(){
  const inputElement = document.querySelector(".js-name-input");

  const inputDate = document.querySelector('.js-dueDate-input');



  const name = inputElement.value;


  const date = inputDate.value;
 

  todoList.push({
    name : name,
    dueDate : date
  });


  inputElement.value = '';

  renderTodoList();
}