import { useEffect, useState } from "react";
import Text from "../../components/Text/Text";
import { getSchedule } from "../../api";
import dayjs from "dayjs";
import "./Classes.css";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");
  const today = dayjs();
  const [selectedDay, setSelectedDay] = useState(today);
  const sunday = today.startOf("week");
  const weekDays = [];
  for (let i = 0; i < 7; i++) {
    const day = sunday.add(i, "day");
    weekDays.push(day);
  }

  useEffect(() => {
    async function loadClasses() {
      setError("");
      try {
        const result = await getSchedule();
        if (!result.ok) {
          setError("Can't load classes");
          return;
        }
        setClasses(result.data);
      } catch {
        setError("Can't reach the server");
      }
    }
    loadClasses();
  }, []);

  const dayClasses = classes.filter((cls) =>
    dayjs(cls.startsAt).isSame(selectedDay, "day"),
  );

  return (
    <div>
      <Text text="Classes Page Here" />
      <div>
        {weekDays.map((day) => (
          <button
            key={day.format("YYYY-MM-DD")}
            disabled={day.isBefore(today, "day")}
            onClick={() => setSelectedDay(day)}
            className={day.isSame(selectedDay, "day") ? "selected-day" : "day"}
          >
            {day.format("ddd")} {day.format("D")}
          </button>
        ))}
      </div>
      <div>
        {dayClasses.length === 0 ? (
          <Text text="No classes on this day." />
        ) : (
          dayClasses.map((cls) => (
            <div key={cls._id}>
              <Text text={cls.name} />
              <Text text={cls.teacherName} />
              <Text text={dayjs(cls.startsAt).format("HH:mm")} />
              <Text text={`${cls.capacity} spots`} />
            </div>
          ))
        )}
      </div>
      {error && <Text text={error} />}
    </div>
  );
}
