import React, { createContext, useState, use,useEffect  } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light");

//   useEffect(() => {
//   document.body.setAttribute("data-theme", theme);
// }, [theme]);

 //initial load pe localStorage check karega
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  //body + localStorage sync
  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);


  const handleToggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, handleToggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

//  YE NAVBAR ICON COMPONENT HAI
export const DarkLight = () => {
  const { theme, handleToggleTheme } = use(ThemeContext);

  return (
    <button onClick={handleToggleTheme} className="theme-btn">
      {/* {theme === "dark" ? "🌙" : "☀️"} */}
      <i className={`fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}`}></i>
    </button>
  );
};
