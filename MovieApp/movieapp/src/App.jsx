import React  from "react";
import { BrowserRouter as Router,Routes,Route} from "react-router-dom";
import TitleCards from "./components/TitleCards/TitleCards";
import Home from "./pages/Home/Home"
import Player from "./pages/Player/Player";  
import Login from "./pages/Login/Login";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/player/:id" element={<Player />} />
      </Routes>
    </Router>
  );
}
export default App;
