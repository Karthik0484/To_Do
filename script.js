// ARRAY

let tasks = [];


// FUNCTION

function addTask(){

let input = document.getElementById("taskInput");

let taskText = input.value;


// CONDITIONAL CHECK

if(taskText === ""){
alert("Please enter a task");
return;
}


// OBJECT

let task = {

id: tasks.length + 1,
name: taskText

};


// PUSH INTO ARRAY

tasks.push(task);


// CLEAR INPUT

input.value = "";


// DISPLAY TASKS

displayTasks();

}


// DISPLAY FUNCTION

function displayTasks(){

let list = document.getElementById("taskList");

list.innerHTML = "";


// FOR OF LOOP

for(let task of tasks){

let li = document.createElement("li");

li.textContent = task.name;

list.appendChild(li);

}

}


// MAP FUNCTION (Example usage)

let numbers = [1,2,3];

let doubled = numbers.map(n => n * 2);

console.log("Map Example:", doubled);


// FOR LOOP

for(let i=0;i<tasks.length;i++){

console.log("Task:", tasks[i]);

}


// FOR IN LOOP

for(let index in tasks){

console.log("Index:", index);

}