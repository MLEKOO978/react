import { Link } from "react-router-dom";
function Score() {
  const score = JSON.parse(localStorage.getItem("score"));
  return (
    <div>
      

      <h2>score: {score}/100</h2>

      <Link to="/quiz"><button>PLAY AGAIN</button></Link>
    </div>
  );
}

export default Score;
