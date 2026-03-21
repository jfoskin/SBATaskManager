let storedTask = [];
let addTaskBtn = document.getElementById("addTaskBtn");
let task = document.getElementById("task");
let list = document.getElementById("list");
let category = document.getElementById("categories");
let deadline = document.getElementById("deadline");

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
	task.value = "";
	deadline.value = "";
});

function renderList() {
	list.innerHTML = "";

	for (let i = 0; i < storedTask.length; i++) {
		let listItem = document.createElement("li");
		listItem.innerText = storedTask[i].taskValue;

		list.appendChild(listItem);
		// let liItem = document.querySelectorAll("#list li");
		// liItem.forEach((item) => {
		let label = document.createElement("label");
		let div = document.createElement("div");
		let checkbox = document.createElement("input");
		checkbox.type = "checkbox";
		checkbox.className = "checkbox";
		checkbox.checked = storedTask[i].completed;
		label.innerText = "In Progress";
		checkbox.addEventListener("change", function () {
			if (!storedTask[i].completed) {
				label.innerText = "Completed";
			}
		});

		// let theCal = new Date();
		let theCat = document.createElement("p");
		let theDeadline = document.createElement("p");
		theDeadline.innerText = deadline.value;
		theCat.innerHTML = category.value;
		label.appendChild(checkbox);
		div.appendChild(label);

		div.appendChild(theDeadline);
		div.appendChild(theCat);
		listItem.appendChild(div);
		// console.log(storedTask);
	}
}

// if (storedTask.length < 0) {
// 	let theLabel = document.getElementsByTagName("label");
// 	console.log(theLabel);
// 	theLabel.addEventListener("click", function () {
// 		let progress = document.querySelectorAll(".checkbox");
// 		if (progress.checked === true) {
// 			theLabel.innerText = "Completed";
// 		}
// 	});
// }
