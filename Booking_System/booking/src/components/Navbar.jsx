import logo from '../assets/Group 131.svg'
import styles from '../components/styleComponent/navbar.module.css'
import ExploreButton from './ExploreButton.jsx'
import { Link } from "react-router-dom";
const Navbar=()=>
{
    return(
        <header className={styles.header}>
            <div className={styles.logo}>
                <img src={logo} alt="Brand Logo"></img>
            </div>
            <nav className={styles.nav}>
                <Link to="/" style={{textDecoration: 'none',}}><button>Add Tour</button></Link>
                <Link to="/addTour" style={{textDecoration: 'none',}}><button>Book Tour</button></Link>
                <Link to="/mytour" style={{textDecoration: 'none',}}><button>My Tours</button></Link>
            </nav>
            <ExploreButton/>
        </header>
    )
}
export default Navbar