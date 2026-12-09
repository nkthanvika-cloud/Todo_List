function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    li.onclick = function() {
        li.style.textDecoration = "line-through";
    };

    let del = document.createElement("button");
    del.textContent = "Delete";

    del.onclick = function() {
        li.remove();
    };

    li.appendChild(del);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}