import {Component} from 'react'
import TabItem from '../TabsItem'
import NavBar from '../NavBar'
import ThumbnailItem from '../ThumbnailItem'
import ScoreCard from '../ScoreCard'
import './index.css'

class MatchGame extends Component {
  constructor(props) {
    super(props)
    const {imagesList} = props
    this.state = {
      activeTabId: 'FRUIT',
      score: 0,
      time: 60,
      isGameOver: false,
      matchImageUrl: imagesList[0].imageUrl,
    }
  }

  componentDidMount() {
    this.startTimer()
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  startTimer = () => {
    this.timerId = setInterval(() => {
      const {time} = this.state
      console.log('Time left:', time)
      if (time > 0) {
        this.setState(prevState => ({time: prevState.time - 1}))
      } else {
        clearInterval(this.timerId)
        this.setState({isGameOver: true})
      }
    }, 1000)
  }

  onTabClick = tabId => {
    this.setState({activeTabId: tabId})
  }

  onThumbnailClick = imageUrl => {
    const {matchImageUrl} = this.state
    if (imageUrl === matchImageUrl) {
      this.setState(prevState => ({
        score: prevState.score + 1,
        matchImageUrl: this.getRandomImage(),
      }))
    } else {
      clearInterval(this.timerId)
      this.setState({isGameOver: true})
    }
  }

  getRandomImage = () => {
    const {imagesList} = this.props
    const randomIndex = Math.floor(Math.random() * imagesList.length)
    return imagesList[randomIndex].imageUrl
  }

  onPlayAgain = () => {
    clearInterval(this.timerId)
    const {imagesList} = this.props
    this.setState(
      {
        activeTabId: 'FRUIT',
        score: 0,
        time: 60,
        isGameOver: false,
        matchImageUrl: imagesList[0].imageUrl,
      },
      this.startTimer,
    )
  }

  renderGame = () => {
    const {tabsList, imagesList} = this.props
    const {activeTabId, matchImageUrl} = this.state

    const filteredThumbnails = imagesList.filter(
      eachThumbnail => eachThumbnail.category === activeTabId,
    )

    return (
      <div>
        <img src={matchImageUrl} alt="match" className="match-image" />

        <ul className="tabs-container">
          {tabsList.map(eachTab => (
            <TabItem
              key={eachTab.tabId}
              tabsListDetails={eachTab}
              isActive={activeTabId === eachTab.tabId}
              onTabClick={this.onTabClick}
            />
          ))}
        </ul>

        <ul className="thumbnails-container">
          {filteredThumbnails.map(eachThumbnail => (
            <ThumbnailItem
              key={eachThumbnail.id}
              imagesListDetails={eachThumbnail}
              onThumbnailClick={this.onThumbnailClick}
            />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {score, time, isGameOver} = this.state
    return (
      <div className="bg-container">
        <NavBar score={score} time={time} />
        {!isGameOver ? (
          this.renderGame()
        ) : (
          <ScoreCard score={score} onPlayAgain={this.onPlayAgain} />
        )}
      </div>
    )
  }
}

export default MatchGame
