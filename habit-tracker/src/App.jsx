import { useEffect, useState } from "react";

function App() {
  const [habits, setHabits] = useState([]);
  const [input, setInput] = useState("");
  const [weekOffset, setWeekOffset] = useState(0);

  // Load data from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("habits");
    if (saved) {
      setHabits(JSON.parse(saved));
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Get week days
  const getWeekDays = (offset = 0) => {
    const today = new Date();

    const currentDay = today.getDay();
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;

    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset + offset * 7);

    const week = [];

    for (let i = 0; i < 7; i++) {
      const day = new Date(monday);
      day.setDate(monday.getDate() + i);

      week.push({
        label: day.toLocaleDateString("en-US", { weekday: "short" }),
        date: day.toDateString(),
        isToday: day.toDateString() === new Date().toDateString(),
      });
    }

    return week;
  };

  const days = getWeekDays(weekOffset);

  // Add Habit
  const addHabit = () => {
    if (input.trim() === "") return;

    const newHabit = {
      id: Date.now(),
      name: input,
      week: {},
    };

    setHabits([...habits, newHabit]);
    setInput("");
  };

  // Toggle Day
  const toggleDay = (habitId, date) => {
    setHabits(
      habits.map((habit) =>
        habit.id === habitId
          ? {
              ...habit,
              week: {
                ...habit.week,
                [date]: !habit.week[date],
              },
            }
          : habit
      )
    );
  };

  // Calculate streak
  const getStreak = (habit) => {
    let streak = 0;

    for (let i = days.length - 1; i >= 0; i--) {
      const date = days[i].date;

      if (habit.week[date]) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚀 Habit Tracker</h1>

      {/* Input */}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a habit..."
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={addHabit} style={{ padding: "8px" }}>
        Add
      </button>

      {/* Week Controls */}
      <div style={{ margin: "15px 0" }}>
        <button onClick={() => setWeekOffset(weekOffset - 1)}>
          ⬅ Prev Week
        </button>

        <button
          onClick={() => setWeekOffset(0)}
          style={{ margin: "0 10px" }}
        >
          🔄 Today
        </button>

        <button onClick={() => setWeekOffset(weekOffset + 1)}>
          Next Week ➡
        </button>
      </div>

      {/* Grid */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Habit</th>
            <th>🔥 Streak</th>

            {days.map((day) => (
              <th
                key={day.date}
                style={{
                  backgroundColor: day.isToday ? "#ffeeba" : "white",
                }}
              >
                {day.label}
                <br />
                <small>{day.date.slice(0, 10)}</small>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {habits.length === 0 ? (
            <tr>
              <td colSpan={9} style={{ textAlign: "center" }}>
                No habits yet. Add your first habit 🚀
              </td>
            </tr>
          ) : (
            habits.map((habit) => (
              <tr key={habit.id}>
                <td>{habit.name}</td>

                {/* Streak */}
                <td style={{ textAlign: "center" }}>
                  {getStreak(habit)} 🔥
                </td>

                {days.map((day) => (
                  <td
                    key={day.date}
                    onClick={() => toggleDay(habit.id, day.date)}
                    style={{
                      cursor: "pointer",
                      textAlign: "center",
                      backgroundColor: day.isToday
                        ? "#fff3cd"
                        : habit.week[day.date]
                        ? "lightgreen"
                        : "white",
                    }}
                  >
                    {habit.week[day.date] ? "✓" : ""}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;