let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

document.getElementById("taskInput").addEventListener("keypress", e=>{
  if(e.key==="Enter") addTask();
});

function save(){
  localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(){
  const list=document.getElementById("taskList");
  list.innerHTML="";

  let filtered = tasks.filter(task=>{
    if(filter==="active") return !task.done;
    if(filter==="done") return task.done;
    return true;
  });

  filtered.forEach(task=>{
    const li=document.createElement("li");

    const text=document.createElement("span");
    text.textContent=task.text;
    if(task.done) text.classList.add("completed");
    text.onclick=()=>toggleTask(task.id);

    const del=document.createElement("button");
    del.textContent="❌";
    del.onclick=()=>deleteTask(task.id);

    li.appendChild(text);
    li.appendChild(del);
    list.appendChild(li);
  });

  document.getElementById("counter").textContent =
    `${tasks.filter(t=>!t.done).length} tasks remaining`;

  save();
}

function addTask(){
  const input=document.getElementById("taskInput");
  if(input.value.trim()==="") return;

  tasks.push({
    id: Date.now(),
    text: input.value,
    done:false
  });

  input.value="";
  renderTasks();
}

function toggleTask(id){
  tasks=tasks.map(t=> t.id===id ? {...t,done:!t.done} : t);
  renderTasks();
}

function deleteTask(id){
  tasks=tasks.filter(t=>t.id!==id);
  renderTasks();
}

function filterTasks(type){
  filter=type;
  renderTasks();
}

function clearCompleted(){
  tasks=tasks.filter(t=>!t.done);
  renderTasks();
}

function searchTasks(){
  const term=document.getElementById("search").value.toLowerCase();
  document.querySelectorAll("#taskList li").forEach(li=>{
    li.style.display=li.textContent.toLowerCase().includes(term)?"flex":"none";
  });
}

renderTasks();
