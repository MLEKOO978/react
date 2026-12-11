import './App.css'
import {BrowserRouter,Routes,Route,Link} from "react-router-dom"
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Score from './pages/score'
import Info from './pages/Info'


function App() {
  
  return (
    <>
      <BrowserRouter>
    <nav>
      <Link to="/">Home</Link>
      <span> </span>
        <Link to="/score">Score</Link>
        <span> </span>
        <Link to="/info">Random Cat Info</Link>
    </nav>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/quiz" element={<Quiz/>}/>
      <Route path="/score" element={<Score/>}/>
      <Route path="/info" element={<Info/>}/>
     </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
