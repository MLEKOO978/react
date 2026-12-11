
import Question from "../components/Question";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Quiz() {
    const [score, setScore] = useState(0);
    const [hp, setHp] = useState(3);
    const [nr, setNr] = useState(1);
    const [answer, setAnswer] = useState(null);
    

    function handleAnswer(value) {
        setAnswer(value);
        setNr(prev => prev + 1);

        if (value === 1) {
            setScore(prev => prev + 1);
        } else {
            setHp(prev => prev - 1);
        }
    }

    useEffect(() => {
    localStorage.setItem("score", JSON.stringify(score));
}, [score]);

    return (
        <div>
        {hp > 0 && score < 100 && (
            <>
                <h1>Question nr {nr}</h1>
                <Question answer={answer} setAnswer={handleAnswer} />
                <p>HP: {hp}</p>
            </>
        )}

        {(hp === 0 || score === 100) && <Link to="/score"><button>See your score</button></Link>}
        
    </div>
    
    );
}

export default Quiz;
