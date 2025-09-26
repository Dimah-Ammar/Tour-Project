import styles from '../components/styleComponent/explorebutton.module.css'
import { Link } from 'react-router-dom'
const ExploreButton =()=>
{
    return(
        <Link to="/explore"><button className={styles.btnExplore}>Explore Now</button></Link>
    )
}
export default ExploreButton