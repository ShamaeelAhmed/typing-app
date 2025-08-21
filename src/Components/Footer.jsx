import { useNavigate } from "react-router-dom"

function Footer() {
    const navigate = useNavigate()
    return (
        <footer>
            <p>Copyright@2025</p>
            <a onClick={() => navigate('./about')}>About Us</a>
        </footer>
    )
}

export default Footer
