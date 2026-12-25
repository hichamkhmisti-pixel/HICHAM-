const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

function addTask() {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  span.onclick = () => li.classList.toggle("done");
  const del = document.createElement("button");
  del.textContent = "حذف";
  del.onclick = () => li.remove();
  li.append(span, del);
  list.appendChild(li);
  input.value = "";
}

addBtn.onclick = addTask;
input.addEventListener("keydown", (e) => { if (e.key === "Enter") addTask(); });
