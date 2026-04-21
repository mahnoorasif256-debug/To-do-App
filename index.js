
function updateProgress(completed, total) {
    const circle = document.getElementById('progress-circle');
    const totalLength = 188.4; 
    
   
    const offset = totalLength - (completed / total) * totalLength;
    
    
    circle.style.strokeDashoffset = offset;
    
   
    document.getElementById('numbers').innerText = `${completed}/${total}`;
}

function updateProgress() {
   
    const allTasks = document.querySelectorAll('.task-item'); 
    const completedTasks = document.querySelectorAll('.task-item.checked'); 
    
    const total = allTasks.length;
    const done = completedTasks.length;
    
   
    document.getElementById('numbers').innerText = `${done}/${total}`;

   
    const circle = document.getElementById('progress-circle');
    const totalLength = 188.4; 
    
  
    const offset = total > 0 ? totalLength - (done / total) * totalLength : totalLength;
    
    circle.style.strokeDashoffset = offset;
}



let ul = document.getElementById('ul')

document.getElementById('input').onkeydown = function(e) {
    if (e.key === "Enter") {
        addTask(); 
    }
};

function addTask(){

let input = document.getElementById('input')
if(input.value.trim()){

let li = document.createElement('li');
li.classList.add('task-item');


let checkbox = document.createElement('input');
checkbox.type = 'checkbox';
checkbox.classList.add('check')

let span = document.createElement('span');
span.innerText = input.value ;
span.classList.add('span')

checkbox.addEventListener('change',function(){

if(this.checked){
span.style.textDecoration = 'line-through'
span.style.color = 'gray '
}else{
span.style.textDecoration = 'none'
span.style.color = "white";
}
updateProgress();
})

li.appendChild(checkbox);
li.appendChild(span);


let btndiv = document.createElement('div');
btndiv.classList.add('button-group');
li.appendChild(btndiv);

let edbtn = document.createElement('button');
edbtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>'
edbtn.setAttribute("onclick",'edittask(this)')
edbtn.classList.add('edit')


let delbtn = document.createElement('button');
delbtn.innerHTML = '<i class="fa-solid fa-trash-can"></i>'
delbtn.setAttribute("onclick",'deletetask(this)')
delbtn.classList.add('dele')


btndiv.appendChild(edbtn);
btndiv.appendChild(delbtn);

ul.appendChild(li);
updateProgress();
}

input.value = '';

}


function deleteAll(){
    ul.innerHTML = ' ';
    updateProgress();
}


function deletetask(btn){
btn.parentNode.parentNode.remove();
updateProgress();
}


function edittask(btn){
let li = btn.parentNode.parentNode;
let span = li.querySelector('span');

let newtask = prompt("Update task" , span.innerText);

if(newtask !== null && newtask.trim() !== ""){
    span.innerText = newtask;
}
updateProgress();
}


function updateProgress() {
    const allTasks = document.querySelectorAll('.task-item'); 
    const completedTasks = document.querySelectorAll('.task-item .checked, .task-item input:checked'); 
    
    const total = allTasks.length;
    const done = completedTasks.length;
    
    document.getElementById('numbers').innerText = `${done}/${total}`;

    const circle = document.getElementById('progress-circle');
    const totalLength = 188.4; 
    const offset = total > 0 ? totalLength - (done / total) * totalLength : totalLength;
    
    circle.style.strokeDashoffset = offset;
}