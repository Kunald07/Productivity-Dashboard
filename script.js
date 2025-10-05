function openFeatures() {
  let allElem = document.querySelectorAll(".elem");
  let allFullElem = document.querySelectorAll(".fullElem");
  let allFullElemBackBtn = document.querySelectorAll(".fullElem .back");
  let sidebar = document.querySelector("section.sidebar");
  var navBtn = document.querySelectorAll(".btn");
  let btnDiv = document.querySelector(".btn-div");
  navBtn.forEach(function (btn) {
    btn.addEventListener("click", function () {
      let index = btn.id;
      allFullElem[index].style.display = "block";
      sidebar.style.display = "none";
    });
  });
  allElem.forEach(function (elem) {
    elem.addEventListener("click", function () {
      allFullElem[elem.id].style.display = "block";
      sidebar.style.display = "none";
    });
  });

  allFullElemBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      allFullElem[back.id].style.display = "none";
      sidebar.style.display = "block";
    });
  });
}
function TodoList() {
  let form = document.querySelector(".addtask form");
  let taskInput = document.querySelector(".addtask form input");
  let taskDetailsInput = document.querySelector(".addtask form textarea");
  let taskCheckBox = document.querySelector(".addtask form #check");
  let allTask = document.querySelector(".alltask");

  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task list is empty");
  }

  function renderTask() {
    var sum = "";

    currentTask.forEach(function (elem, idx) {
      sum += `<div class="task">
    <h5>${elem.task} <span>${elem.detalis}</span></h5>
    <span class="${elem.imp}">IMP</span>
    <button id=${idx}>Mark as Completed</button>
    </div>`;
    });

    allTask.innerHTML = sum;
    localStorage.setItem("currentTask", JSON.stringify(currentTask));
    var markCompletedBtn = document.querySelectorAll(".task button");
    markCompletedBtn.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    // console.log(taskInput.value)
    // console.log(taskDetailsInput.value)
    currentTask.push({
      task: taskInput.value,
      detalis: taskDetailsInput.value,
      imp: taskCheckBox.checked,
    });
    renderTask();
    taskInput.value = "";
    taskDetailsInput.value = "";
    taskCheckBox = false;
  });
}
function dailyPlanner() {
  var dayPlanner = document.querySelector(".day-planner");

  var hours = Array.from({ length: 18 }, (elem, idx) => {
    return `${6 + idx}:00 - ${7 + idx}:00`;
  });
  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  var wholeDaySome = "";
  hours.forEach(function (elem, idx) {
    var savedData = dayPlanData[idx] || "";
    wholeDaySome += `<div class="day-planner-time">
  <p>${elem}</p>
  <input id=${idx} type="text" placeholder="..." value="${savedData}">
  </div>`;
  });

  dayPlanner.innerHTML = wholeDaySome;
  var dayPlannerInput = document.querySelectorAll(".day-planner input");

  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      dayPlanData[elem.id] = elem.value;
      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}
function motivationalQuote() {
  var motivationQuote = document.querySelector(".moti-2 h1");
  var motivationAuthor = document.querySelector(".moti-3 h4");

  async function fetchQuote() {
    let response = await fetch("https://api.quotable.io/random");
    let data = await response.json();
    motivationQuote.innerHTML = data.content;
    motivationAuthor.innerHTML = `- ${data.author}`;
  }

  fetchQuote();
}
function pomodoroTimer() {
  let timer = document.querySelector(".pomo-timer p");
  let startBtn = document.querySelector(".pomo-timer .start");
  let pauseBtn = document.querySelector(".pomo-timer .pause");
  let resetBtn = document.querySelector(".pomo-timer .reset");
  let session = document.querySelector(".Pomodoro-fullpage .session");
  let timerInterval = null;
  let isWorkSession = true;

  let totalSeconds = 25 * 60;

  function updateTimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  }
  updateTimer();

  function startTimer() {
    if (timerInterval !== null) return;
    if (isWorkSession) {
      session.innerHTML = "Work Session";
      session.style.backgroundColor = "#fdca93";
      totalSeconds = 25 * 60;
      timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
          totalSeconds--;
          updateTimer();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          isWorkSession = false;
          timer.innerHTML = "05:00";
        }
      }, 5);
    } else {
      session.innerHTML = "Break Session";
      session.style.backgroundColor = "#93fdcb";
      totalSeconds = 5 * 60;
      timerInterval = setInterval(() => {
        if (totalSeconds > 0) {
          totalSeconds--;
          updateTimer();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          isWorkSession = true;
          timer.innerHTML = "25:00";
        }
      }, 5);
    }
  }

  function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  function resetTimer() {
    clearInterval(timerInterval);
    isWorkSession = true;
    totalSeconds = 25 * 60;
    updateTimer();
  }

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);
}
function weatherFunctunality() {
  var header1Time = document.querySelector(".header-1 h1");
  var header1Day = document.querySelector(".header-1 h2");
  var header2Date = document.querySelector(".header-2 h4");
  var header2Temp = document.querySelector(".header-2 h2");

  async function weatherAPICall() {
    var apiKey = "ce2167aec1ff43818bf42916252005";
    var city = "Gondia";
    var response = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
    );
    var data = await response.json();
    console.log(data.current.temp_c);
    header2Temp.innerHTML = `${data.current.temp_c}°C`;
  }
  weatherAPICall();

  function timeDate() {
    const totalDaysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    var date = new Date();
    var daysOfWeek = totalDaysOfWeek[date.getDay()];
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var tarik = date.getDate();
    var month = monthNames[date.getMonth()];
    var year = date.getFullYear();
    header2Date.innerHTML = `${tarik} ${month}, ${year}`;
    var ampm = hours >= 12 ? "PM" : "AM";
    header1Day.innerHTML = `${daysOfWeek}`;
    if (hours > 12) {
      header1Time.innerHTML = `${dayOfWeek}, ${String(hours - 12).padStart(
        "2",
        "0"
      )}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart(
        "2",
        "0"
      )} PM`;
    } else {
      header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart(
        "2",
        "0"
      )}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart(
        "2",
        "0"
      )} AM`;
    }
  }
  setInterval(() => {
    timeDate();
  }, 1000);
}
openFeatures();
TodoList();
dailyPlanner();
motivationalQuote();
pomodoroTimer();
weatherFunctunality();
