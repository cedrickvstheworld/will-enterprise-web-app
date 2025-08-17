"use client";
import styles from "./top-nav-b.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faRightToBracket,
  faCartShopping,
  faPeopleGroup,
} from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useRef } from "react";

export default function TopNavB() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();
  const hamburgerRef = useRef();

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={`${styles.navbar} relative flex`}>
      <div
        className={`${styles.mainLinks} hidden lg:flex w-140 xl:w-160 h-15 justify-items-center align-items-center`}
      >
        <a href="#" className={styles.navItem}>
          Company
        </a>
        <a href="#solutions" className={styles.navItem}>
          Solutions
        </a>
        <a href="#" className={styles.navItem}>
          Services
        </a>
        <a href="#" className={styles.navItem}>
          Careers
        </a>
        <a href="#" className={styles.navItem}>
          Sustainability
        </a>
        <a href="#" className={styles.navItem}>
          Contact
        </a>
      </div>

      <div
        className={`${styles.navSContainer} hidden lg:flex space-x-5 absolute right-5 xl:right-10 items-center`}
      >
        <div>
          <FontAwesomeIcon
            icon={faSearch}
            style={{ color: "var(--dark)" }}
            className="relative inset-y-0 left-6 flex items-center pointer-events-none"
          />
          <input className={styles.search} placeholder="Search" />
        </div>
        <a href="#" title="Orders" className={styles.navItemS}>
          <FontAwesomeIcon icon={faCartShopping} />
        </a>
        <a href="#" title="Communities" className={styles.navItemS}>
          <FontAwesomeIcon icon={faPeopleGroup} />
        </a>
        <a href="#" title="Login" className={styles.navItemS}>
          <FontAwesomeIcon icon={faRightToBracket} />
        </a>
      </div>

      <div ref={hamburgerRef} className="lg:hidden absolute right-3">
        <button
          className="text-dark focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* Hamburger Icon */}
          <svg
            className="w-6 h-6 cursor-pointer"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
      {/* Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          style={{ backgroundColor: "var(--light)" }}
          className="absolute top-full right-0 w-full py-4 z-10 lg:hidden shadow-[0_6px_10px_-4px_rgba(0,0,0,0.1)]"
        >
          <ul className="flex flex-col items-center gap-4">
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Login
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Orders
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Communities
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Contact
              </a>
            </li>
          </ul>
          <hr className="my-4 border-t border-gray-300" />
          <ul className="flex flex-col items-center gap-4">
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Company
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Solutions
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Sustainability
              </a>
            </li>
            <li>
              <a href="#" className="text-[var(--dark)] hover:text-gray-400">
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
