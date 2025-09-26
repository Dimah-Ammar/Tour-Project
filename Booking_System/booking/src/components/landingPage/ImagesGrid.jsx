import styles from '../styleComponent/imageGrid.module.css'
import img1 from '../../assets/Rectangle 8.svg'
import img2 from '../../assets/Rectangle 7.svg'
import img3 from '../../assets/Rectangle 6.svg'

const ImageGrid=()=>
{
    return(
        <section className={styles.right}>
            <div className={styles.bgShape}>
            </div>
            <div className={styles.imagesGrid}>
                <img src={img1} className={styles.imageBig}/>
                <img src={img2} className={styles.imageSmall}/>
                <img src={img3} className={styles.imageSmall2}/>
            </div>
        </section>
    )

}
export default ImageGrid