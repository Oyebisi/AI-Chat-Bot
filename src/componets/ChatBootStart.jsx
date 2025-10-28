import React from 'react'
import './ChatBootStart.css'
const ChatBootStart = ({onStartChat}) => {
  return(
  <div className="start-page">
    <button className="start-page-btn" onClick={onStartChat}>Chat AI</button>
  </div>
  )
}

export default ChatBootStart