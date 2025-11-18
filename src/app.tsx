import Home from "@/pages/home";
import AboutAye from "@/pages/about-aye";
import Music from "@/pages/music";
import Surprises from "@/pages/surprises";
import Games from "@/pages/games";
import Questions from "@/pages/questions";
import Letter from "@/pages/letter";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import EasterEgg from "@/components/EasterEgg";

export function App() {
  return (
    <BrowserRouter>
      <EasterEgg />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutAye />} />
        <Route path="/music" element={<Music />} />
        <Route path="/surprises" element={<Surprises />} />
        <Route path="/games" element={<Games />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/letter" element={<Letter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
