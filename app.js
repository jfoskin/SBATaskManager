let storedTask = [];
let addTaskBtn = document.getElementById("addTaskBtn");
let task = document.getElementById("task");
let list = document.getElementById("list");
let category = document.getElementById("categories").value;

let taskDetails;

addTaskBtn.addEventListener("click", function (e) {
	e.preventDefault();
	taskValue = task.value;

	if (taskValue === "") {
		alert("Enter a task");
		return;
	}

	storedTask.push(taskValue);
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
	let liItem = document.querySelectorAll("#list li");
	liItem.forEach((item) => {
		let span = document.createElement("span");
		let checkbox = document.createElement("input");
		checkbox.type = "checkbox";
		let theCal = new Date();
		let theCat = document.createElement("p");
		let deadline = document.createElement("p");

		deadline.innerHTML = theCal;
		theCat.innerHTML = category;
		span.appendChild(checkbox);

		span.appendChild(deadline);
		span.appendChild(theCat);
		item.appendChild(span);
	});
}
