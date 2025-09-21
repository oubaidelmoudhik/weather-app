import React, { useState, useEffect, useRef } from "react";
import "./dropdown.css";

const Dropdown = ({ items = [], defaultSelected = null }) => {
  const [selectedItem, setSelectedItem] = useState(
    defaultSelected || (items.length > 0 ? items[0] : "")
  );
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const contentRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState(0);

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

  // Update maxHeight dynamically
  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(contentRef.current.scrollHeight);
    }
  }, [items, isOpen, selectedItem]);

  return (
    <div className={`dropdown ${isOpen ? "open" : ""}`} ref={dropdownRef}>
      <button
        className="text-preset-7 dropdown-item"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedItem}
      </button>
      <div
        className="dropdown-content"
        ref={contentRef}
        style={{ maxHeight: isOpen ? `${maxHeight}px` : "0px" }}
      >
        {items
          .filter((item) => item !== selectedItem)
          .map((item) => (
            <div
              className="dropdown-item text-preset-7"
              key={item}
              onClick={() => {
                setSelectedItem(item);
                setIsOpen(false);
              }}
            >
              {item}
            </div>
          ))}
      </div>
    </div>
  );
};

export default Dropdown;
