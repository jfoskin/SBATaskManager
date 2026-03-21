let storedTask = [];
let addTaskBtn = document.getElementById("addTaskBtn");
let task = document.getElementById("task");
let list = document.getElementById("list");
let category = document.getElementById("categories");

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
		let label = document.createElement("label");
		let div = document.createElement("div");
		let checkbox = document.createElement("input");
		checkbox.type = "checkbox";
		checkbox.className = "checkbox";
		label.innerText = "In Progress";

		let theCal = new Date();
		let theCat = document.createElement("p");
		let deadline = document.createElement("p");

		deadline.innerHTML = theCal;
		theCat.innerHTML = category.value;
		label.appendChild(checkbox);
		div.appendChild(label);

		div.appendChild(deadline);
		div.appendChild(theCat);
		item.appendChild(div);
	});
}
