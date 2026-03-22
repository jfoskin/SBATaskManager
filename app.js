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
	// let deadlineValue = new Date(deadline.value).toLocaleString();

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
			(selected === "completed" && storedTasks[i].completed) ||
			(selected === "in-progress" && !storedTasks[i].completed)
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
				if (!storedTask[i].completed) {
					storedTask[i].completed = true;
					label.innerText = "Completed";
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
			console.log(storedTask);
		}
		//  else if (selected === "completed" && !storedTask[i].completed) {
		// 	let listItem = document.createElement("li");
		// 	let div = document.createElement("div");

		// 	listItem.innerText = storedTask[i].taskValue;

		// 	list.appendChild(listItem);

		// 	let label = document.createElement("label");
		// 	label.innerText = "In Progress";

		// 	let checkbox = document.createElement("input");
		// 	checkbox.type = "checkbox";
		// 	checkbox.className = "checkbox";
		// 	checkbox.checked = storedTask[i].completed;
		// 	checkbox.addEventListener("change", function () {
		// 		if (!storedTask[i].completed) {
		// 			storedTask[i].completed = true;
		// 			label.innerText = "Completed";
		// 		}
		// 	});

		// 	let theCat = document.createElement("p");
		// 	let theDeadline = document.createElement("p");

		// 	theDeadline.innerText = storedTask[i].deadline;
		// 	theCat.innerHTML = storedTask[i].category;

		// 	let dateChecker = new Date().getTime();
		// 	if (deadline.value.valueAsNumber < dateChecker) {
		// 		{
		// 			let overdue = document.createElement("p");
		// 			overdue.innerText = "OVERDUE";
		// 			div.appendChild(overdue);
		// 		}
		// 	}

		// 	label.appendChild(checkbox);
		// 	div.appendChild(label);
		// 	div.appendChild(theDeadline);
		// 	div.appendChild(theCat);
		// 	listItem.appendChild(div);
		// 	console.log(storedTask);
		// } else {
		// 	let listItem = document.createElement("li");
		// 	let div = document.createElement("div");

		// 	listItem.innerText = storedTask[i].taskValue;

		// 	list.appendChild(listItem);

		// 	let label = document.createElement("label");
		// 	label.innerText = "In Progress";

		// 	let checkbox = document.createElement("input");
		// 	checkbox.type = "checkbox";
		// 	checkbox.className = "checkbox";
		// 	checkbox.checked = storedTask[i].completed;
		// 	checkbox.addEventListener("change", function () {
		// 		if (!storedTask[i].completed) {
		// 			storedTask[i].completed = true;
		// 			label.innerText = "Completed";
		// 		}
		// 	});

		// 	let theCat = document.createElement("p");
		// 	let theDeadline = document.createElement("p");

		// 	theDeadline.innerText = storedTask[i].deadline;
		// 	theCat.innerHTML = storedTask[i].category;

		// 	let dateChecker = new Date().getTime();
		// 	if (deadline.value.valueAsNumber < dateChecker) {
		// 		{
		// 			let overdue = document.createElement("p");
		// 			overdue.innerText = "OVERDUE";
		// 			div.appendChild(overdue);
		// 		}
		// 	}

		// 	label.appendChild(checkbox);
		// 	div.appendChild(label);
		// 	div.appendChild(theDeadline);
		// 	div.appendChild(theCat);
		// 	listItem.appendChild(div);
		// 	console.log(storedTask);
		// }
	}
}

filtering.addEventListener("change", function () {
	renderList();
	saveTasksToLocalStorage();
	// for (let i = 0; i < storedTask.length; i++) {
	// 	if (filtering.value === "completed" && storedTask[i].completed === true) {
	// 		console.log(storedTask[i]);
	// 	}
	// }
});

function saveTasksToLocalStorage() {
	localStorage.setItem("storedTasks", JSON.stringify(storedTasks));
}
