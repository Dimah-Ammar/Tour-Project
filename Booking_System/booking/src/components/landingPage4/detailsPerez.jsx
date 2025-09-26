import React from 'react'
import styles from "../styleComponent/details.module.css"
import image1 from '../../assets/Rectangle 91.svg'
import image2 from '../../assets/Rectangle 92.svg'
import image3 from '../../assets/Rectangle 94.svg'
import image4 from '../../assets/Rectangle 95.svg'
import image5 from '../../assets/Rectangle 96.svg'
const Perez = () => {
  return (
    <section className={styles.perezSection}>
    <h1>Perez Art Museum Miami</h1>
    <div className={styles.metaInfo}>
      <span>📍 Miami</span>
      <span>💲 $50 - $200</span>
      <span>🕒 3 Days</span>
    </div>
    <div className={styles.perez}>
      <img src={image1} className={styles.pim1} alt="image1" />
      <div className={styles.images}>
        <div className={styles.pimageRows}>
          <img src={image2} className={styles.pim2} alt="image2" />
          <img src={image3} className={styles.pim3} alt="image3" />
          <img src={image4} className={styles.pim4} alt="image4" />
          <img src={image5} className={styles.pim5} alt="image5" />
        </div>
      </div>
    </div>
    <p>
      The Pérez Art Museum Miami—officially known as the Jorge M. Pérez Art Museum of Miami-Dade County—
      is a contemporary art museum located in Downtown Miami, Florida.
    </p>
    <br />
    <p>
      Founded in 1984 as the Center for the Fine Arts, it became known as the Miami Art Museum from 1996 until it was renamed in 2013 upon the opening its new building designed by Herzog &amp; de Meuron at 1103 Biscayne Boulevard.
    </p>
    <br />
    <p>
      PAMM, along with the $275 million Phillip and Patricia Frost Museum of Science and a city park which are being built in the area with completion in 2017, is part of the 20- acre Museum Park
    </p>
  </section>
  )
}

export default Perez
