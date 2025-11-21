import { Search } from "lucide-react";
import { useContext, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";
import { IoClose } from "react-icons/io5";

import axios from "axios";

const links = [
  "Business",
  "EnterTainment",
  "General",
  "Health",
  "Science",
  "Sports",
  "Technology",
];

function NavBar({ setArticles }) {
  const { theme, setTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      localStorage.setItem("theme", "light");
    }
  };

  const handleSearch = async (e) => {
    const search = e.target.value;
    try {
      const res = await axios.get(
        `https://newsapi.org/v2/top-headlines?q=${search}&apiKey=${
          import.meta.env.VITE_API_KEY
        }`
      );
      setArticles(res.data.articles);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" bg-white w-full dark:bg-blue-900 shadow-md z-10">
      <div className=" flex  items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        {/* LOGO */}
        <div className="md:text-2xl text-lg font-bold dark:text-gray-200 text-blue-600">
          NewsApp
        </div>

        {/* LINKS */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => {
            return (
              <Link
                key={link}
                to={`/${link.toLowerCase()}`}
                className="text-gray-700 dark:text-gray-200
                dark:hover:text-white hover:text-blue-900 transition
                cursor-pointer">
                {link}
              </Link>
            );
          })}
        </div>

        {/* SEARCH */}
        <div className="flex items-center justify-center gap-4">
          <div className="relative bg-gray-200 rounded-lg">
            <Search className="absolute w-4 h-4 left-3 top-1/2 -translate-y-1/2 text-muted-foreground " />
            <input
              onChange={handleSearch}
              type="text"
              placeholder="Search news..."
              className="md:pl-10 pl-8 pr-3 py-1 w-32 dark:bg-gray-400 rounded dark:text-white md:w-64 outline-none focus:outline-none"
            />
          </div>

          <button
            onClick={toggleTheme}
            className="bg-blue-600 text-white dark:bg-gray-800 dark:text-gray-300 px-2 py-2 rounded-lg cursor-pointer">
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          <button
            onClick={() => setOpen(!open)}
            className=" dark:text-gray-300 font-bold  md:hidden cursor-pointer">
            {open ? <IoClose size={25} /> : <FiMenu size={25} />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          {links.map((link) => {
            return (
              <Link
                key={link}
                to={`/${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block py-2 text-gray-700 dark:text-green-200 hover:text-blue-600 dark:text-white transition">
                {link}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default NavBar;
