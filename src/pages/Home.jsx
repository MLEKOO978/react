import { Link } from "react-router-dom";

function Home(){
return (
    <div>
      <h1>Cat Quiz</h1>
      
        <Link to="/quiz"><button>PLAY</button></Link>

    </div>
  );
}

export default Home;