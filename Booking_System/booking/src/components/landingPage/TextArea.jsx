import styles from '../styleComponent/textArea.module.css'
import ExploreButton from '../ExploreButton.jsx'

const TextArea=()=>
{
    return(
        <section className={styles.left}>
            <h1 className={styles.title}>
                <span className={styles.underline}>Explore</span>
                 The New World <br/> With Tourbay
            </h1>
            <p className={styles.subtitle}>
                No matter where in the world you want to go, we can help get you there and make your tour a stupendous memory.
            </p>
            <div className={styles.explorebtn}>
                <ExploreButton/>
            </div>
        </section>
    )
}
export default TextArea