let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let tasksDiv = document.querySelector(".tasks");

// Empty Array To Store The Tasks
let arrayOfTasks = [];
//check if Theres Tasks In Local Storage
if(localStorage.getItem("tasks")){
    arrayOfTasks = JSON.parse(localStorage.getItem("tasks"));
}
//Trigger Get Data From Local Storage Function
getDataFromLocalStorage();
// Add Task
submit.onclick = function (){
    if(input.value !== "")
    {
        addTaskToArray(input.value); // Add Tasks To Array Of Tasks
        input.value = ""; // Empty the field
    }
}

//Click on Tasks Element
tasksDiv.addEventListener("click", (e)=>{
    //Delete Button
    if(e.target.classList.contains("del")){
        // Remove Task From Local Storage
        deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
        //Remove Elemnt from page
        e.target.parentElement.remove();
    }
    //Task Element
    if(e.target.classList.contains("task")){
        //Toggle Completed For the Task
        toggleStatueTaskWith(e.target.getAttribute("data-id"));
        // Toggle Done Class
        e.target.classList.toggle("done");
    }
})

function addTaskToArray(taskText){
    //Task Data
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false,
    };
    //Push Task To Array Of Tasks
    arrayOfTasks.push(task);
    //Add Tasks To Page
    addElementsToPageForm(arrayOfTasks);
    //Add Tasks To Local Storage
    addDataToLocalStorageFrom(arrayOfTasks);


}
function addElementsToPageForm(arrayOfTasks){
    //Empty tasks Div
    tasksDiv.innerHTML = "";
    //Looping On Array Of tasks
    arrayOfTasks.forEach((task) => {
        //create Main Div
        let div = document.createElement("div");
        div.className = "task";
        //Check If Task is Done
        if(task.completed){
            div.className = "task done";
        }
        div.setAttribute("data-id" , task.id);
        div.appendChild(document.createTextNode(task.title));
        // Create delete Button 
        let span = document.createElement("span");
        span.className = "del";
        span.appendChild(document.createTextNode("Delete"));
        div.appendChild(span);
        tasksDiv.appendChild(div);
    });
}

function addDataToLocalStorageFrom(arrayOfTasks){
    window.localStorage.setItem("tasks", JSON.stringify(arrayOfTasks));
}

function getDataFromLocalStorage(){
    let data = window.localStorage.getItem("tasks");
    if(data){
        let tasks = JSON.parse(data);

        addElementsToPageForm(tasks);
    }
}
function deleteTaskWith(taskId){
    // for(let i = 0;i<arrayOfTasks.length;i++)
    // {
    //     console.log(`${arrayOfTasks[i].id}==== ${taskId}`);
    // }
    arrayOfTasks = arrayOfTasks.filter((task) => task.id != taskId);
    addDataToLocalStorageFrom(arrayOfTasks);
}

function toggleStatueTaskWith(taskId){
    for(let i = 0 ;i< arrayOfTasks.length;i++)
    {
        if(arrayOfTasks[i].id == taskId){
            arrayOfTasks[i].completed == false?
            (arrayOfTasks[i].completed = true):
            (arrayOfTasks[i].completed = false );
        }
    }
    addDataToLocalStorageFrom(arrayOfTasks);

}