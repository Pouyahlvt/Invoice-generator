import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Generatepage, Homepage } from "./componenets/helpercomp";
import TempsPage from "./componenets/temppage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/temppage" element={<TempsPage />} />
        <Route path="/generating" element={<Generatepage />} />
      </Routes>
    </BrowserRouter>
  );
}
