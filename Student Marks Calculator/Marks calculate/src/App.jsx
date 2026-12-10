import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import SubjectSetup from "./pages/SubjectSetup";
import MarksCalculator from "./pages/MarksCalculator";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SubjectSetup />} />
        <Route path="/calculator" element={<MarksCalculator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;