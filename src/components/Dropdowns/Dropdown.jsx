import { useState, useEffect, useRef } from "react";
import "./dropdown.css";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function Dropdown() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className={`dropdown ${isOpen ? "open" : ""}`} ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)}>{selectedDay}</button>
      <div className="dropdown-content">
        {days
          .filter((day) => day !== selectedDay)
          .map((day) => (
            <div
              key={day}
              onClick={() => {
                setSelectedDay(day);
                setIsOpen(false);
              }}
            >
              {day}
            </div>
          ))}
      </div>
    </div>
  );
}
