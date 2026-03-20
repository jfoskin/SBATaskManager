let storedTask = [];
let addTaskBtn = document.getElementById("addTaskBtn");
let task = document.getElementById("task");
let list = document.getElementById("list");

addTaskBtn.addEventListener("click", function () {
	task = task.value;

	if (task === "") {
		alert("Enter a task");
	}

	storedTask.push(task);

	list.appendChild(listItem);
});
