import './index.css'

const TabItem = props => {
  const {tabsListDetails, onTabClick, isActive} = props
  const {tabId, displayText} = tabsListDetails
  const activeClass = isActive ? 'active-tab' : ''
  const onClickTab = () => {
    onTabClick(tabId)
  }

  return (
    <li className="tab-item">
      <button
        className={`tab-button ${activeClass}`}
        type="button"
        onClick={onClickTab}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
