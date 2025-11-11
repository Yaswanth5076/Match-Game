import './index.css'

const NavBar = props => {
  const {score, time} = props

  return (
    <nav className="bav-bar">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
        alt="website logo"
        className="website-logo"
      />
      <ul className="score-time">
        <li className="score">
          <div className="score-container">
            <p className="score-label">Score: </p>
            <p className="score-value">{score}</p>
          </div>
        </li>
        <li className="timer">
          <img
            src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
            alt="timer"
            className="timer-icon"
          />
          <p>{time} sec</p>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
