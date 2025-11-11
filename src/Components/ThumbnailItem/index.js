import './index.css'

const ThumbnailItem = props => {
  const {imagesListDetails, onThumbnailClick} = props
  const {thumbnailUrl, imageUrl} = imagesListDetails
  const onClickThumbnailButton = () => {
    onThumbnailClick(imageUrl)
  }
  
  return (
    <li className="thumbnail">
      <button
        className="thumbnail-btn"
        type="button"
        onClick={onClickThumbnailButton}
      >
        <img className="thumbnail-image" src={thumbnailUrl} alt="thumbnail" />
      </button>
    </li>
  )
}

export default ThumbnailItem
