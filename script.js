let data = JSON.parse(localStorage.getItem("calorieData")) || {};

let currentDate = new Date();
let selectedDate = null;

const calendar = document.getElementById("calendar");
const monthLabel = document.getElementById("monthLabel");
const selectedDateLabel = document.getElementById("selectedDateLabel");

document.getElementById("prevMonth").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

document.getElementById("nextMonth").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

document.getElementById("addBtn").onclick = () => {
  if (!selectedDate) return;

  const food = document.getElementById("foodInput").value;
  const calories = document.getElementById("calorieInput").value;

  if (!food || !calories) return;

  if (!data[selectedDate]) data[selectedDate] = [];

  data[selectedDate].push({ food, calories });

  localStorage.setItem("calorieData", JSON.stringify(data));

  document.getElementById("foodInput").value = "";
  document.getElementById("calorieInput").value = "";

  renderEntries();
  renderCalendar();
};

function renderCalendar() {
  calendar.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  monthLabel.textContent = `${monthNames[month]} ${year}`;

  const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  weekdays.forEach(d => {
    const el = document.createElement("div");
    el.className = "weekday";
    el.textContent = d;
    calendar.appendChild(el);
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    calendar.appendChild(document.createElement("div"));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;

    const cell = document.createElement("div");
    cell.className = "day";
    cell.textContent = day;

    if (data[dateStr]) {
      cell.classList.add("hasData");
    }

    if (dateStr === selectedDate) {
      cell.classList.add("selected");
    }

    cell.onclick = () => {
      selectedDate = dateStr;
      selectedDateLabel.textContent = dateStr;
      renderEntries();
      renderCalendar();
    };

    calendar.appendChild(cell);
  }
}

function renderEntries() {
  const list = document.getElementById("entryList");
  list.innerHTML = "";

  if (!selectedDate || !data[selectedDate]) return;

  data[selectedDate].forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.food} - ${item.calories} kcal`;
    list.appendChild(li);
  });
}

document.getElementById("exportBtn").onclick = () => {
  let output = "Calorie Tracker Export\n\n";

  for (let date in data) {
    output += `Date: ${date}\n`;
    let total = 0;

    data[date].forEach(e => {
      output += `  - ${e.food}: ${e.calories}\n`;
      total += Number(e.calories);
    });

    output += `  Total: ${total} kcal\n\n`;
  }

  const blob = new Blob([output], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "calories.txt";
  a.click();

  URL.revokeObjectURL(url);
};

renderCalendar();

document.getElementById("calcBtn").onclick = () => {
    const deficit = Number(document.getElementById("deficitInput").value);
    const days = Number(document.getElementById("daysInput").value);
  
    if (!deficit || !days) return;
  
    const kcalPerKg = 7700;
    const lossKg = (deficit * days) / kcalPerKg;
  
    document.getElementById("result").textContent =
      `Estimated weight loss: ${lossKg.toFixed(2)} kg`;
  };