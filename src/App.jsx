import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./component/Home";
import Layout from "./component/Layout";
import About from "./component/nextpage/About";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
