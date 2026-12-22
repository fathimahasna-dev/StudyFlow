import { useState } from "react";
import {
  LayoutDashboard, CalendarDays, CheckSquare, Target,
  BarChart3, Settings, Search, Bell, Plus, Clock3,
  Trash2, Flame, BookOpen, ChevronRight, ChevronLeft,
  Pencil, Menu, X, Code, Database, Globe, Trophy,
  GraduationCap, CheckCircle2
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area,
  CartesianGrid, Tooltip, XAxis
} from "recharts";

import "./App.css";

const initialTasks = [
  { id: 1, title: "Complete React practice", subject: "Web Development", time: "09:00 AM", done: true },
  { id: 2, title: "Study Database Management", subject: "Database", time: "11:00 AM", done: false },
  { id: 3, title: "Prepare assignment notes", subject: "Management", time: "02:00 PM", done: false },
  { id: 4, title: "Practice JavaScript", subject: "Programming", time: "04:00 PM", done: false },
];

const weeklyData = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 4 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 5 },
  { day: "Fri", hours: 4 },
  { day: "Sat", hours: 6 },
  { day: "Sun", hours: 5 },
];

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Tasks", icon: CheckSquare },
  { name: "Calendar", icon: CalendarDays },
  { name: "Study Goals", icon: Target },
  { name: "Analytics", icon: BarChart3 },
  { name: "Settings", icon: Settings },
];

const goalColors = [
  { name: "Purple", className: "goal-purple", icon: Code },
  { name: "Teal", className: "goal-teal", icon: Database },
  { name: "Pink", className: "goal-pink", icon: Globe },
  { name: "Orange", className: "goal-orange", icon: GraduationCap },
  { name: "Blue", className: "goal-blue", icon: BookOpen },
];

function getToday() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [newTask, setNewTask] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settings, setSettings] = useState(() => {
  const saved = localStorage.getItem("studyFlowSettings");

  if (saved) {
    try {
      return {
        name: "Student",
        email: "",
        theme: "dark",
        notifications: true,
        ...JSON.parse(saved)
      };
    } catch {
      // Use default settings if saved data is invalid
    }
  }

  return {
    name: "Student",
    email: "",
    theme: "dark",
    notifications: true
  };
});

function saveSettings() {
  localStorage.setItem(
    "studyFlowSettings",
    JSON.stringify(settings)
  );

  alert("Settings saved successfully!");
}

function resetSettings() {
  const defaultSettings = {
    name: "Student",
    email: "",
    theme: "dark",
    notifications: true
  };

  setSettings(defaultSettings);
  localStorage.setItem(
    "studyFlowSettings",
    JSON.stringify(defaultSettings)
  );

  alert("Settings reset successfully!");
}

  // Calendar states
  const [scheduleList, setScheduleList] = useState([
    { id: 1, title: "Study React.js", date: "2026-12-23", time: "09:00", category: "Programming" },
    { id: 2, title: "Database Practice", date: "2026-12-24", time: "11:00", category: "Database" },
  ]);

  const [scheduleTitle, setScheduleTitle] = useState("");
  const [scheduleDate, setScheduleDate] = useState(getToday());
  const [scheduleTime, setScheduleTime] = useState("");
  const [scheduleCategory, setScheduleCategory] = useState("Programming");
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [editingScheduleId, setEditingScheduleId] = useState(null);

  // Study Goals states
  const [goals, setGoals] = useState([
    { id: 1, title: "Complete React.js Course", category: "Programming", progress: 65, targetDate: "2027-01-15", color: "goal-purple" },
    { id: 2, title: "Learn Database Management", category: "Database", progress: 40, targetDate: "2027-01-20", color: "goal-teal" },
    { id: 3, title: "Build a Web Development Project", category: "Web Development", progress: 80, targetDate: "2027-02-10", color: "goal-pink" },
    { id: 4, title: "Complete Management Notes", category: "Management", progress: 25, targetDate: "2027-01-30", color: "goal-orange" },
  ]);

  const [goalTitle, setGoalTitle] = useState("");
  const [goalCategory, setGoalCategory] = useState("Programming");
  const [goalDate, setGoalDate] = useState("");
  const [goalColor, setGoalColor] = useState("goal-purple");
  const [editingGoalId, setEditingGoalId] = useState(null);

  const completedTasks = tasks.filter(task => task.done).length;
  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const completedGoals = goals.filter(goal => goal.progress === 100).length;
  const averageGoalProgress = goals.length
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : 0;

  // TASK FUNCTIONS
  function addTask() {
    if (!newTask.trim()) {
      alert("Please enter a task!");
      return;
    }

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        title: newTask.trim(),
        subject: "Personal Study",
        time: "New task",
        done: false,
      },
    ]);

    setNewTask("");
    setShowInput(false);
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  // CALENDAR FUNCTIONS
  function resetScheduleForm() {
    setScheduleTitle("");
    setScheduleDate(selectedDate);
    setScheduleTime("");
    setScheduleCategory("Programming");
    setEditingScheduleId(null);
  }

  function addSchedule() {
    if (!scheduleTitle.trim() || !scheduleDate || !scheduleTime) {
      alert("Please fill in all schedule details!");
      return;
    }

    if (editingScheduleId !== null) {
      setScheduleList(prev =>
        prev.map(item =>
          item.id === editingScheduleId
            ? { ...item, title: scheduleTitle.trim(), date: scheduleDate, time: scheduleTime, category: scheduleCategory }
            : item
        )
      );
    } else {
      setScheduleList(prev => [
        ...prev,
        {
          id: Date.now(),
          title: scheduleTitle.trim(),
          date: scheduleDate,
          time: scheduleTime,
          category: scheduleCategory,
        },
      ]);
    }

    setSelectedDate(scheduleDate);
    const [year, month] = scheduleDate.split("-").map(Number);
    setCurrentMonth(new Date(year, month - 1, 1));
    setScheduleTitle("");
    setScheduleDate(scheduleDate);
    setScheduleTime("");
    setScheduleCategory("Programming");
    setEditingScheduleId(null);
  }

  function editSchedule(item) {
    setEditingScheduleId(item.id);
    setScheduleTitle(item.title);
    setScheduleDate(item.date);
    setScheduleTime(item.time);
    setScheduleCategory(item.category);
    setSelectedDate(item.date);
    const [year, month] = item.date.split("-").map(Number);
    setCurrentMonth(new Date(year, month - 1, 1));
  }

  function deleteSchedule(id) {
    setScheduleList(prev => prev.filter(item => item.id !== id));
    if (editingScheduleId === id) resetScheduleForm();
  }

  function changeMonth(amount) {
    setCurrentMonth(prev =>
      new Date(prev.getFullYear(), prev.getMonth() + amount, 1)
    );
  }

  function selectCalendarDate(dateKey) {
    setSelectedDate(dateKey);
    setScheduleDate(dateKey);
    setEditingScheduleId(null);
    setScheduleTitle("");
    setScheduleTime("");
    setScheduleCategory("Programming");
  }

  // STUDY GOAL FUNCTIONS
  function resetGoalForm() {
    setGoalTitle("");
    setGoalCategory("Programming");
    setGoalDate("");
    setGoalColor("goal-purple");
    setEditingGoalId(null);
  }

  function saveGoal() {
    if (!goalTitle.trim() || !goalDate) {
      alert("Please enter a goal title and target date!");
      return;
    }

    if (editingGoalId !== null) {
      setGoals(prev =>
        prev.map(goal =>
          goal.id === editingGoalId
            ? {
                ...goal,
                title: goalTitle.trim(),
                category: goalCategory,
                targetDate: goalDate,
                color: goalColor,
              }
            : goal
        )
      );
    } else {
      setGoals(prev => [
        ...prev,
        {
          id: Date.now(),
          title: goalTitle.trim(),
          category: goalCategory,
          progress: 0,
          targetDate: goalDate,
          color: goalColor,
        },
      ]);
    }

    resetGoalForm();
  }

  function editGoal(goal) {
    setEditingGoalId(goal.id);
    setGoalTitle(goal.title);
    setGoalCategory(goal.category);
    setGoalDate(goal.targetDate);
    setGoalColor(goal.color);
  }

  function deleteGoal(id) {
    setGoals(prev => prev.filter(goal => goal.id !== id));
    if (editingGoalId === id) resetGoalForm();
  }

  function updateGoalProgress(id, value) {
    setGoals(prev =>
      prev.map(goal =>
        goal.id === id
          ? { ...goal, progress: Number(value) }
          : goal
      )
    );
  }

  // TASK COMPONENT
  function TaskSection() {
    return (
      <section className="panel tasks-panel">
        <div className="panel-heading">
          <div>
            <h3>{activeMenu === "Dashboard" ? "Today's Tasks" : "My Tasks"}</h3>
            <p>Manage your daily study activities</p>
          </div>

          <button className="add-task-button" onClick={() => setShowInput(!showInput)}>
            <Plus size={17} /> Add Task
          </button>
        </div>

        {showInput && (
          <div className="task-input-area">
            <input
              type="text"
              placeholder="Enter your new task..."
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addTask()}
            />
            <button onClick={addTask}>Add</button>
          </div>
        )}

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-tasks">No tasks yet. Add your first task!</p>
          ) : (
            tasks.map(task => (
              <div className={`task-row ${task.done ? "task-done" : ""}`} key={task.id}>
                <button
                  className={`task-checkbox ${task.done ? "checked" : ""}`}
                  onClick={() => toggleTask(task.id)}
                  aria-label="Complete task"
                >
                  {task.done && <CheckSquare size={16} />}
                </button>

                <div className="task-details">
                  <h4>{task.title}</h4>
                  <p>{task.subject}</p>
                </div>

                <span className="task-time"><Clock3 size={14} /> {task.time}</span>

                <button className="delete-task" onClick={() => deleteTask(task.id)} aria-label="Delete task">
                  <Trash2 size={17} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="task-footer">
          <span>{completedTasks} of {tasks.length} tasks completed</span>
          <span>{progress}% completed</span>
        </div>
      </section>
    );
  }

  // CALENDAR COMPONENT
  function CalendarSection() {
    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();

    const selectedSchedules = scheduleList
      .filter(item => item.date === selectedDate)
      .sort((a, b) => a.time.localeCompare(b.time));

    return (
      <section className="calendar-page">
        <div className="welcome-section">
          <div>
            <p className="welcome-small">PLAN YOUR LEARNING</p>
            <h2>My Study Calendar <span>✦</span></h2>
            <p>Organise your study time and stay productive.</p>
          </div>
          <div className="welcome-decoration">✧</div>
        </div>

        <div className="calendar-layout">
          <div className="panel calendar-main">
            <div className="calendar-heading">
              <div>
                <h3>{currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
                <p>Select a date to view your activities.</p>
              </div>
              <div className="calendar-navigation">
                <button onClick={() => changeMonth(-1)}><ChevronLeft size={19} /></button>
                <button onClick={() => changeMonth(1)}><ChevronRight size={19} /></button>
              </div>
            </div>

            <div className="calendar-weekdays">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div key={day}>{day}</div>
              ))}
            </div>

            <div className="calendar-grid">
              {Array.from({ length: firstDay }).map((_, index) => (
                <div className="calendar-day empty" key={`empty-${index}`} />
              ))}

              {Array.from({ length: daysInMonth }).map((_, index) => {
                const day = index + 1;
                const dateKey = [
                  currentMonth.getFullYear(),
                  String(currentMonth.getMonth() + 1).padStart(2, "0"),
                  String(day).padStart(2, "0"),
                ].join("-");

                const hasSchedule = scheduleList.some(item => item.date === dateKey);
                const isToday = dateKey === getToday();

                return (
                  <button
                    key={day}
                    className={`calendar-day ${selectedDate === dateKey ? "selected-day" : ""} ${isToday ? "today-day" : ""}`}
                    onClick={() => selectCalendarDate(dateKey)}
                  >
                    <span>{day}</span>
                    {hasSchedule && <i />}
                  </button>
                );
              })}
            </div>

            <div className="calendar-legend">
              <span><i /> Scheduled study day</span>
              <span><b /> Selected date</span>
            </div>
          </div>

          <div className="panel calendar-form-panel">
            <div className="panel-heading">
              <div>
                <h3>{editingScheduleId !== null ? "Edit Schedule" : "Add New Schedule"}</h3>
                <p>Create your study plan</p>
              </div>
              <CalendarDays size={23} color="#B58AFF" />
            </div>

            <div className="calendar-form">
              <label>Study Activity</label>
              <input value={scheduleTitle} onChange={e => setScheduleTitle(e.target.value)} placeholder="Enter study activity..." />

              <label>Date</label>
              <input
                type="date"
                value={scheduleDate}
                onChange={e => {
                  setScheduleDate(e.target.value);
                  setSelectedDate(e.target.value);
                  if (e.target.value) {
                    const [year, month] = e.target.value.split("-").map(Number);
                    setCurrentMonth(new Date(year, month - 1, 1));
                  }
                }}
              />

              <label>Time</label>
              <input type="time" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} />

              <label>Subject Category</label>
              <select value={scheduleCategory} onChange={e => setScheduleCategory(e.target.value)}>
                <option>Programming</option>
                <option>Database</option>
                <option>Management</option>
                <option>Web Development</option>
                <option>Personal Study</option>
              </select>

              <button className="add-task-button calendar-submit" onClick={addSchedule}>
                <Plus size={17} /> {editingScheduleId !== null ? "Update Schedule" : "Add Schedule"}
              </button>

              {editingScheduleId !== null && (
                <button className="calendar-cancel" onClick={resetScheduleForm}>Cancel Editing</button>
              )}
            </div>
          </div>
        </div>

        <div className="panel calendar-activities">
          <div className="panel-heading">
            <div>
              <h3>Study Activities</h3>
              <p>Activities for {selectedDate}</p>
            </div>
            <span className="chart-period">{scheduleList.length} Schedules</span>
          </div>

          {selectedSchedules.length === 0 ? (
            <div className="empty-tasks calendar-empty">
              <CalendarDays size={35} />
              <h3>No activities for this date</h3>
              <p>Select another date or add a new study schedule.</p>
            </div>
          ) : selectedSchedules.map(item => (
            <div className="task-row" key={item.id}>
              <div className="stat-icon purple"><BookOpen size={19} /></div>
              <div className="task-details">
                <h4>{item.title}</h4>
                <p>{item.category}</p>
              </div>
              <span className="task-time"><Clock3 size={14} /> {item.time}</span>
              <button className="calendar-edit" onClick={() => editSchedule(item)}><Pencil size={16} /></button>
              <button className="delete-task" onClick={() => deleteSchedule(item.id)}><Trash2 size={17} /></button>
            </div>
          ))}
        </div>

        <div className="panel calendar-activities">
          <div className="panel-heading">
            <div>
              <h3>All Scheduled Activities</h3>
              <p>Your complete study schedule</p>
            </div>
          </div>

          {scheduleList.length === 0 ? (
            <p className="empty-tasks">No schedules added yet.</p>
          ) : [...scheduleList].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)).map(item => (
            <div className="task-row" key={`all-${item.id}`}>
              <div className="stat-icon blue"><CalendarDays size={19} /></div>
              <div className="task-details">
                <h4>{item.title}</h4>
                <p>{item.category} · {item.date}</p>
              </div>
              <span className="task-time"><Clock3 size={14} /> {item.time}</span>
              <button className="calendar-edit" onClick={() => editSchedule(item)}><Pencil size={16} /></button>
              <button className="delete-task" onClick={() => deleteSchedule(item.id)}><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // STUDY GOALS COMPONENT
  function StudyGoalsSection() {
    return (
      <section className="goals-page">
        <div className="goals-hero">
          <div>
            <p className="welcome-small">DREAM BIG • STUDY SMART</p>
            <h2>My Study Goals <span>✦</span></h2>
            <p>Set your goals, track your progress and celebrate every achievement!</p>
          </div>
          <div className="goals-hero-icon"><Trophy size={58} /></div>
        </div>

        <div className="goal-summary-grid">
          <div className="goal-summary-card summary-purple">
            <div className="goal-summary-icon"><Target size={23} /></div>
            <h2>{goals.length}</h2>
            <p>Total Goals</p>
          </div>

          <div className="goal-summary-card summary-teal">
            <div className="goal-summary-icon"><CheckCircle2 size={23} /></div>
            <h2>{completedGoals}</h2>
            <p>Completed Goals</p>
          </div>

          <div className="goal-summary-card summary-pink">
            <div className="goal-summary-icon"><Flame size={23} /></div>
            <h2>{goals.length - completedGoals}</h2>
            <p>Goals In Progress</p>
          </div>

          <div className="goal-summary-card summary-orange">
            <div className="goal-summary-icon"><BarChart3 size={23} /></div>
            <h2>{averageGoalProgress}%</h2>
            <p>Average Progress</p>
          </div>
        </div>

        <div className="panel goal-form-panel">
          <div className="panel-heading">
            <div>
              <h3>{editingGoalId !== null ? "Edit Your Goal" : "Create a New Goal"}</h3>
              <p>Every big achievement starts with a small goal.</p>
            </div>
            <div className="goal-form-icon"><Plus size={23} /></div>
          </div>

          <div className="goal-form">
            <div className="goal-field">
              <label>Goal Title</label>
              <input
                type="text"
                placeholder="Example: Complete React course"
                value={goalTitle}
                onChange={e => setGoalTitle(e.target.value)}
              />
            </div>

            <div className="goal-field">
              <label>Category</label>
              <select value={goalCategory} onChange={e => setGoalCategory(e.target.value)}>
                <option>Programming</option>
                <option>Database</option>
                <option>Web Development</option>
                <option>Management</option>
                <option>Personal Study</option>
              </select>
            </div>

            <div className="goal-field">
              <label>Target Date</label>
              <input
                type="date"
                value={goalDate}
                onChange={e => setGoalDate(e.target.value)}
              />
            </div>

            <div className="goal-field">
              <label>Card Colour</label>
              <select value={goalColor} onChange={e => setGoalColor(e.target.value)}>
                {goalColors.map(color => (
                  <option key={color.className} value={color.className}>{color.name}</option>
                ))}
              </select>
            </div>

            <div className="goal-form-actions">
              <button className="goal-save-button" onClick={saveGoal}>
                <Plus size={17} />
                {editingGoalId !== null ? "Update Goal" : "Add New Goal"}
              </button>

              {editingGoalId !== null && (
                <button className="goal-cancel-button" onClick={resetGoalForm}>Cancel</button>
              )}
            </div>
          </div>
        </div>

        <div className="goals-list-heading">
          <div>
            <h3>Your Goals</h3>
            <p>Keep moving forward, one step at a time.</p>
          </div>
          <span className="goals-count">{goals.length} Goals</span>
        </div>

        {goals.length === 0 ? (
          <div className="panel empty-goals">
            <Target size={42} />
            <h3>No goals yet!</h3>
            <p>Create your first study goal and start your journey.</p>
          </div>
        ) : (
          <div className="goals-cards-grid">
            {goals.map(goal => {
              const colour = goalColors.find(item => item.className === goal.color) || goalColors[0];
              const GoalIcon = colour.icon;

              return (
                <div className={`goal-card ${goal.color}`} key={goal.id}>
                  <div className="goal-card-top">
                    <div className="goal-card-icon"><GoalIcon size={23} /></div>
                    <span className={`goal-status ${goal.progress === 100 ? "status-complete" : ""}`}>
                      {goal.progress === 100 ? "Completed" : "In Progress"}
                    </span>
                  </div>

                  <p className="goal-category">{goal.category}</p>
                  <h3>{goal.title}</h3>

                  <div className="goal-card-progress-info">
                    <span>Progress</span>
                    <strong>{goal.progress}%</strong>
                  </div>

                  <div className="goal-progress-track">
                    <div style={{ width: `${goal.progress}%` }} />
                  </div>

                  <div className="goal-slider-area">
                    <label>Update your progress</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={goal.progress}
                      onChange={e => updateGoalProgress(goal.id, e.target.value)}
                    />
                  </div>

                  <div className="goal-target-date">
                    <CalendarDays size={15} />
                    Target: {goal.targetDate}
                  </div>

                  {goal.progress === 100 && (
                    <div className="goal-congratulations">
                      <Trophy size={16} /> Congratulations! Goal completed.
                    </div>
                  )}

                  <div className="goal-card-actions">
                    <button onClick={() => editGoal(goal)}>
                      <Pencil size={15} /> Edit
                    </button>
                    <button onClick={() => deleteGoal(goal.id)}>
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    );
  }

  return (
   <div className={`app-container ${settings.theme === "light" ? "light-theme" : "dark-theme"}`}>
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><BookOpen size={23} /></div>
          <h2>Study<span>Flow</span></h2>
          <button className="mobile-close" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>

        <p className="menu-label">MENU</p>

        <nav className="sidebar-menu">
          {menuItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`menu-item ${activeMenu === item.name ? "active" : ""}`}
                onClick={() => {
                  setActiveMenu(item.name);
                  setShowInput(false);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {activeMenu === item.name && <div className="active-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Flame size={22} /></div>
            <h3>Stay focused!</h3>
            <p>Small steps every day lead to big results.</p>
            <button onClick={() => setActiveMenu("Study Goals")}>
              View goals <ChevronRight size={15} />
            </button>
          </div>

          <div className="sidebar-user">
            <div className="user-avatar"><BookOpen size={22} /></div>
            <div>
              <h4>Student</h4>
              <p>MIT Undergraduate</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setSidebarOpen(true)}><Menu size={22} /></button>
            <div>
              <p className="date-text">YOUR STUDY WORKSPACE</p>
              <h1>{activeMenu === "Dashboard" ? "My Dashboard" : activeMenu}</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="icon-button"><Search size={19} /></button>
            <button className="icon-button notification"><Bell size={19} /><span /></button>
            <div className="topbar-profile"><BookOpen size={20} /></div>
          </div>
        </header>

        {/* DASHBOARD */}
        {activeMenu === "Dashboard" && (
          <>
            <section className="welcome-section">
              <div>
                <p className="welcome-small">YOUR LEARNING JOURNEY</p>
                <h2>Welcome back, Student! <span>✦</span></h2>
                <p>Stay focused, stay consistent. Make today count.</p>
              </div>
              <div className="welcome-decoration">✧</div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon purple"><CheckSquare size={21} /></div>
                  <span className="stat-trend">Today</span>
                </div>
                <h2>{completedTasks}/{tasks.length}</h2>
                <p>Tasks Completed</p>
                <div className="mini-progress"><div style={{ width: `${progress}%` }} /></div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon pink"><Clock3 size={21} /></div>
                  <span className="stat-trend">This week</span>
                </div>
                <h2>29.5 <small>hrs</small></h2>
                <p>Study Time</p>
                <div className="stat-note">Keep up the good work!</div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon orange"><Flame size={21} /></div>
                  <span className="stat-trend">Amazing!</span>
                </div>
                <h2>7 <small>days</small></h2>
                <p>Study Streak</p>
                <div className="stat-note">You're building a habit.</div>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon blue"><Target size={21} /></div>
                  <span className="stat-trend">Weekly goal</span>
                </div>
                <h2>75<small>%</small></h2>
                <p>Goal Progress</p>
                <div className="mini-progress"><div style={{ width: "75%" }} /></div>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="panel study-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Study Activity</h3>
                    <p>Your weekly learning progress</p>
                  </div>
                  <span className="chart-period">This week</span>
                </div>

                <div className="chart-summary">
                  <h2>29.5 <small>hours</small></h2>
                  <span>Weekly study time</span>
                </div>

                <div className="chart-area">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyData}>
                      <defs>
                        <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#9865F5" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#9865F5" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="#383044" strokeDasharray="4 4" vertical={false} />
                      <XAxis dataKey="day" stroke="#9B93AA" tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="hours" stroke="#A77BFF" strokeWidth={3} fill="url(#studyGradient)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="panel goals-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Weekly Study Goal</h3>
                    <p>You're doing great!</p>
                  </div>
                  <Target size={22} color="#B58AFF" />
                </div>

                <div className="goal-circle">
                  <div className="goal-circle-inner">
                    <h2>75%</h2>
                    <p>Completed</p>
                  </div>
                </div>

                <div className="goal-description">
                  <span>21 / 28 hours</span>
                  <span>7 hours left</span>
                </div>
                <div className="goal-bar"><div /></div>
                <p className="goal-message">Keep going! You're almost there.</p>
              </div>
            </section>
            <TaskSection />
          </>
        )}

        {/* MY TASKS */}
        {activeMenu === "My Tasks" && (
          <>
            <section className="welcome-section">
              <div>
                <p className="welcome-small">PLAN YOUR DAY</p>
                <h2>Stay productive! <span>✦</span></h2>
                <p>Organise your study activities and complete your tasks.</p>
              </div>
              <div className="welcome-decoration">✓</div>
            </section>

            <section className="stats-grid">
              <div className="stat-card"><div className="stat-icon purple"><CheckSquare size={21} /></div><h2>{tasks.length}</h2><p>Total Tasks</p></div>
              <div className="stat-card"><div className="stat-icon pink"><CheckSquare size={21} /></div><h2>{completedTasks}</h2><p>Completed Tasks</p></div>
              <div className="stat-card"><div className="stat-icon orange"><Clock3 size={21} /></div><h2>{tasks.length - completedTasks}</h2><p>Pending Tasks</p></div>
              <div className="stat-card"><div className="stat-icon blue"><Target size={21} /></div><h2>{progress}%</h2><p>Task Progress</p></div>
            </section>
            <TaskSection />
          </>
        )}

        {/* CALENDAR */}
        {activeMenu === "Calendar" && <CalendarSection />}

        {/* STUDY GOALS */}
        {activeMenu === "Study Goals" && <StudyGoalsSection />}

        {/* ANALYTICS PAGE */}
{activeMenu === "Analytics" && (
  <section className="goals-page">

    <div className="goals-hero">
      <div>
        <p className="welcome-small">YOUR LEARNING PERFORMANCE</p>
        <h2>Study Analytics ✦</h2>
        <p>Track your productivity and monitor your progress.</p>
      </div>
      <div className="goals-hero-icon">
        <BarChart3 size={55} />
      </div>
    </div>

    <div className="stats-grid">

      <div className="stat-card">
        <div className="stat-icon purple">
          <CheckSquare size={22} />
        </div>
        <h2>{tasks.length}</h2>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <div className="stat-icon pink">
          <CheckCircle2 size={22} />
        </div>
        <h2>{completedTasks}</h2>
        <p>Completed Tasks</p>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange">
          <Target size={22} />
        </div>
        <h2>{averageGoalProgress}%</h2>
        <p>Average Goal Progress</p>
      </div>

      <div className="stat-card">
        <div className="stat-icon blue">
          <CalendarDays size={22} />
        </div>
        <h2>{scheduleList.length}</h2>
        <p>Total Schedules</p>
      </div>

    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h3>Weekly Study Activity</h3>
          <p>Your study hours throughout the week</p>
        </div>
        <span className="chart-period">This Week</span>
      </div>

      <div className="chart-summary">
        <h2>29.5 <small>Hours</small></h2>
        <span>Weekly study time</span>
      </div>

      <div className="chart-area">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9865F5" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#9865F5" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#383044" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="day" stroke="#9B93AA" />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="hours"
              stroke="#A77BFF"
              strokeWidth={3}
              fill="url(#analyticsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="panel">
      <h3>Performance Summary</h3>

      <div className="goal-description">
        <span>Task Completion</span>
        <strong>{progress}%</strong>
      </div>

      <div className="goal-bar">
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="goal-description" style={{ marginTop: 20 }}>
        <span>Study Goals Progress</span>
        <strong>{averageGoalProgress}%</strong>
      </div>

      <div className="goal-bar">
        <div style={{ width: `${averageGoalProgress}%` }} />
      </div>

      <p className="goal-message">
        Keep learning and improving every day!
      </p>
    </div>

  </section>
)}

{/* SETTINGS PAGE */}
{activeMenu === "Settings" && (
  <section className="settings-page">

    <div className="goals-hero">
      <div>
        <p className="welcome-small">PERSONALISE YOUR WORKSPACE</p>
        <h2>Settings <span>✦</span></h2>
        <p>Manage your profile and customise your StudyFlow experience.</p>
      </div>

      <div className="goals-hero-icon">
        <Settings size={55} />
      </div>
    </div>

    {/* PROFILE SETTINGS */}
    <div className="panel settings-card">

      <div className="panel-heading">
        <div>
          <h3>Profile Information</h3>
          <p>Update your personal details.</p>
        </div>

        <div className="stat-icon purple">
          <GraduationCap size={22} />
        </div>
      </div>

      <div className="settings-form">

        <div className="settings-field">
          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={settings.name}
            onChange={e =>
              setSettings({
                ...settings,
                name: e.target.value
              })
            }
          />
        </div>

        <div className="settings-field">
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={settings.email}
            onChange={e =>
              setSettings({
                ...settings,
                email: e.target.value
              })
            }
          />
        </div>

      </div>
    </div>

    {/* APPEARANCE SETTINGS */}
    <div className="panel settings-card">

      <div className="panel-heading">
        <div>
          <h3>Appearance</h3>
          <p>Choose your preferred theme.</p>
        </div>

        <div className="stat-icon pink">
          <Settings size={22} />
        </div>
      </div>

      <div className="settings-field">
        <label>Application Theme</label>

        <select
          value={settings.theme}
          onChange={e =>
            setSettings({
              ...settings,
              theme: e.target.value
            })
          }
        >
          <option value="dark">Dark Theme</option>
          <option value="light">Light Theme</option>
        </select>
      </div>

    </div>

    {/* NOTIFICATION SETTINGS */}
    <div className="panel settings-card">

      <div className="panel-heading">
        <div>
          <h3>Notifications</h3>
          <p>Manage your notification preference.</p>
        </div>

        <div className="stat-icon orange">
          <Bell size={22} />
        </div>
      </div>

      <div className="notification-setting">

        <div>
          <h4>Enable Notifications</h4>
          <p>Save your notification preference.</p>
        </div>

        <label className="settings-switch">
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={e =>
              setSettings({
                ...settings,
                notifications: e.target.checked
              })
            }
          />

          <span className="settings-slider"></span>
        </label>

      </div>
    </div>

    {/* ACTION BUTTONS */}
    <div className="settings-actions">

      <button
        className="settings-save-button"
        onClick={saveSettings}
      >
        <CheckCircle2 size={18} />
        Save Changes
      </button>

      <button
        className="settings-reset-button"
        onClick={resetSettings}
      >
        <Trash2 size={18} />
        Reset Settings
      </button>

    </div>

  </section>
)}

        <footer className="footer">
          <p>© 2026 StudyFlow. Designed for better learning.</p>
          <p>Stay focused. Keep growing. ✦</p>
        </footer>
      </main>
    </div>
  );
}

export default App;