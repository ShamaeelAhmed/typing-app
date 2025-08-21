import { Navigate, useNavigate } from "react-router-dom"
import SettingsIcon from '../assets/Settings.svg'
import ReplayIcon from '../assets/Replay.svg'

function Header() {
  const navigate = useNavigate()
  return (
    <header>
      <div className="logoContainer">
        <a onClick={() => navigate('./')}>LOGO</a>
      </div>

      <div className="replayButtonContainer">
        <img src={ReplayIcon} alt="replay" onClick={() => navigate('./')} />
      </div>

      <ul className="menu">
        <li onClick={() => navigate('./about')}><a href="">About </a></li>
        <li >
          <a href="#"><img src={SettingsIcon} alt="" /></a>
        </li>
      </ul>
    </header>
  )
}

export default Header
