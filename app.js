let storedTask = [];
let addTaskBtn = document.getElementById("addTaskBtn");
let task = document.getElementById("task");
let list = document.getElementById("list");
let category = document.getElementById("categories");

addTaskBtn.addEventListener("click", function () {
	task = task.value;

	if (task === "") {
		alert("Enter a task");
	}

	storedTask.push(task);
	renderList();
	task.value = "";
});

function renderList() {
	list.innerHTML = "";
	for (let i = 0; i < storedTask.length; i++) {
		let listItem = document.createElement("li");
		listItem.innerText = storedTask[i];

		list.appendChild(listItem);
	}
}
