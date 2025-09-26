import Navbar from '../components/Navbar.jsx'
import TextArea from '../components/landingPage/TextArea.jsx'
import ImageGrid from '../components/landingPage/ImagesGrid.jsx'
import styles from './stylePage/landing.module.css'
import { useEffect } from "react";
  
const LandingPage=()=>
{
    useEffect(() => {
    document.title = "Home"; // Tab name
  }, []);
    return(
        <div className={styles.page}>
            <main className={styles.main}>
                <TextArea/>
                <ImageGrid/>
            </main>
        </div>
    )
}
export default LandingPage