import './index.css'

const ScoreCard = props => {
  const {score, onPlayAgain} = props

  return (
    <div className="score-card">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="trophy"
      />
      <p>Your Score</p>
      <h1>{score}</h1>
      <button type="button" className="play-again" onClick={onPlayAgain}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
          className="reset-icon"
        />
        Play Again
      </button>
    </div>
  )
}

export default ScoreCard
