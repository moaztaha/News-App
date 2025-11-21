import { useContext, useEffect, useState } from "react";
import NavBar from "./component/NavBar";
import News from "./pages/News";
import { ThemeContext } from "./context/ThemeContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const { theme } = useContext(ThemeContext);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  return (
    <>
      <BrowserRouter>
        <NavBar setArticles={setArticles} />
        <Routes>
          <Route
            path="/"
            element={
              <News
                country="us"
                category="general"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />

          <Route
            path="/business"
            element={
              <News
                country="us"
                category="business"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />
          <Route
            path="/general"
            element={
              <News
                country="us"
                category="general"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />
          <Route
            path="/enterTainment"
            element={
              <News
                country="us"
                category="enterTainment"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />

          <Route
            path="/health"
            element={
              <News
                country="us"
                category="health"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />

          <Route
            path="/science"
            element={
              <News
                country="us"
                category="science"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />

          <Route
            path="/sports"
            element={
              <News
                country="us"
                category="sports"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />

          <Route
            path="/technology"
            element={
              <News
                country="us"
                category="technology"
                articles={articles}
                setArticles={setArticles}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
