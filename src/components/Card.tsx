import Image from "next/image";
import styles from "./card.module.css";

export default function Card() {
    return (
        <div className={styles.card}>
            <div className={styles.cardimg}>
                <Image
                src={'/img/classical_concert.jpg'}
                alt="placeholder"
                fill={true}
                objectFit="cover"
                />
                <div className={styles.imgtext}>
                    <h3> Classical Concert </h3>
                </div>
            </div>
            
            <div className={styles.cardtext}>
                <p>Experience timeless masterpieces performed live by professional orchestras and conductors.</p>
            </div>
        </div>
    );
}