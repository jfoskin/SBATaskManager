let storedTask = [];
let addTaskBtn = document.getElementById("addTaskBtn");
let task = document.getElementById("task");
let list = document.getElementById("list");
let category = document.getElementById("categories");
let deadline = document.getElementById("deadline");
let filtering = document.getElementById("filtering");

let taskDetails;

addTaskBtn.addEventListener("click", function (e) {
	e.preventDefault();
	taskValue = task.value;

	if (taskValue === "") {
		alert("Enter a task");
		return;
	}

	storedTask.push({
		taskValue,
		completed: false,
		category: category.value,
		deadline: deadline.value,
	});
	renderList();
	saveTasksToLocalStorage();
	task.value = "";
	deadline.value = "";
});

function renderList() {
	let selected = filtering.value;

	list.innerHTML = "";

	for (let i = 0; i < storedTask.length; i++) {
		if (
			selected === "all" ||
			(selected === "completed" && !storedTask[i].completed) ||
			(selected === "in-progress" && storedTask[i].completed)
		) {
			let listItem = document.createElement("li");
			let div = document.createElement("div");

			listItem.innerText = storedTask[i].taskValue;

			list.appendChild(listItem);

			let label = document.createElement("label");
			label.innerText = "In Progress";

			let checkbox = document.createElement("input");
			checkbox.type = "checkbox";
			checkbox.className = "checkbox";
			checkbox.checked = storedTask[i].completed;
			checkbox.addEventListener("change", function () {
				// Update the task's completion status based on checkbox state
				storedTask[i].completed = this.checked;

				// Save tasks to local storage after updating a task
				saveTasksToLocalStorage();

				// Update the label text accordingly
				if (this.checked) {
					label.innerText = "Completed";
				} else {
					label.innerText = "In Progress";
				}
			});

			let theCat = document.createElement("p");
			let theDeadline = document.createElement("p");

			theDeadline.innerText = storedTask[i].deadline;
			theCat.innerHTML = storedTask[i].category;

			let dateChecker = new Date().getTime();
			if (deadline.value.valueAsNumber < dateChecker) {
				{
					let overdue = document.createElement("p");
					overdue.innerText = "OVERDUE";
					div.appendChild(overdue);
				}
			}

			label.appendChild(checkbox);
			div.appendChild(label);
			div.appendChild(theDeadline);
			div.appendChild(theCat);
			listItem.appendChild(div);
		}
	}
}

filtering.addEventListener("change", function () {
	renderList();
	saveTasksToLocalStorage();
});

function saveTasksToLocalStorage() {
	localStorage.setItem("storedTask", JSON.stringify(storedTask));
}
