const Array = [1,2,3,4,5].forEach((value,index)=>{
    if(value%2==0){
        console.log(`Even number in list (${value}) at index : ${index}`);
        console.log(index);
    }
});
console.log(index);



const tasks= JSON.parse(localStorage.getItem('tasks')) || [];
let completion = JSON.parse(localStorage.getItem('completion')) || 0;
taskUpdate(tasks);
document.querySelector('.completedTasks').innerHTML = `Completed tasks : ${completion}`;

function deleteTask(index){
    tasks.splice(index, 1);
    taskUpdate(tasks);
}

function completeTask(reset=false){
    if(reset){
        completion = -1;
    }
        completion += 1;
    document.querySelector('.completedTasks').innerHTML = `Completed tasks : ${completion}`;
    localStorage.setItem('completion', JSON.stringify(completion));
}

function taskUpdate(tasks){
    const taskList = document.querySelector('.taskList');
    taskList.innerHTML = '';
    for(let i=0; i<tasks.length; i++){
        taskList.innerHTML += `<li style = "margin:0"> <p> ${tasks[i].taskName} </p> 
            <p>${tasks[i].taskDate}</p>
            <button class = 'deletebtn' onclick="deleteTask(${i})">Delete</button>
            <button class = 'completebtn' onclick="completeTask();deleteTask(${i});">Completed</button>  </li>`;
    }
    localStorage.setItem('tasks', JSON.stringify(tasks));
}


function addTask (){
    const taskName = document.querySelector('.taskName').value;
    const taskDate = document.querySelector('.taskDate').value;
    if(taskName === '' || taskDate === '' ) {
        alert('Please enter both task name and date.');
        return;
    }
    tasks.push({taskName,taskDate});
    taskUpdate(tasks);
    document.querySelector('.taskName').value = '';
    document.querySelector('.taskDate').value = '';
    // taskList.appendChild(newTask);
    // taskInput.value = '';
    // const deleteBtn = document.createElement('button');
    // deleteBtn.textContent = 'Delete';
    // newTask.appendChild(deleteBtn);
    // deleteBtn.addEventListener('click', function(){
        //     taskList.removeChild(newTask);
        // });
    }
