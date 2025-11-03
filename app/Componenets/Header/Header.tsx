'use client';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <Link href="/">
                    <Image 
                        src="/logo (1).png" 
                        alt="App Logo" 
                        width={120} 
                        height={120}
                        priority 
                    />
                </Link>
            </div>

            <nav>
                <ul className={styles.nav}>
                    <li>
                        <Link href="/home" className={styles.nav_link}>
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/MyCloset" className={styles.nav_link}>
                            My Closet
                        </Link>
                    </li>
                    <li>
                        <Link href="/MyLooks" className={styles.nav_link}>
                            My Looks
                        </Link>
                    </li>
                    <li>
                        <Link href="/UploadClothes" className={styles.nav_link}>
                            Upload Clothes
                        </Link>
                    </li>
                    <li>
                        <Link href="/Profile" className={styles.nav_link}>
                            Profile
                        </Link>
                    </li>
                    <li>
                        <button className={`${styles.nav_link} ${styles.logout}`}>
                            Logout
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
