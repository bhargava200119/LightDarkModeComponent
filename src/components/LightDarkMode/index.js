// Write your code here
import {Component} from 'react'
import './index.css'

class LightDarkMode extends Component {
  state = {isDarkMode: true}

  changeMode = () =>{
    this.setState(prevState=>(
      {isDarkMode:!prevState.isDarkMode}
    ))
  }

  render() {
    const {isDarkMode} = this.state
    let text = isDarkMode ? 'Light Mode' : 'Dark Mode'
    let containerClassName = isDarkMode ? 'mode-container light' : 'mode-container dark'
    let btnClassName = isDarkMode ? 'btn light-mode' : 'btn dark-mode'

    return (
      <div className="bg-container">
        <div  className={containerClassName}>
          <h1>Click To Change Mode</h1>
          <button className={btnClassName} onClick={this.changeMode}>
            {text}
          </button>
        </div>
      </div>
    )
  }
}

export default LightDarkMode
