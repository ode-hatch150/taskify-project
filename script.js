document.getElementById("addTaskBtn").addEventListener("click", function(){
  let taskInput = document.getElementById("taskInput").value;
  if(taskInput !== ""){
    let li = document.createElement("li");
    li.innerHTML = `${taskInput} <span class="delete-btn">X</span>`;

    li.querySelector(".delete-btn").addEventListener("click", function(){
      li.remove();
    });

    document.getElementById("taskList").appendChild(li);
    document.getElementById("taskInput").value = "";
  } else {
    alert("Please enter a task!");
  }
});
