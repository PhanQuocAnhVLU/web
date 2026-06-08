import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <Link href="/" className={styles.logo}>
          Tech<span>News</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Mới nhất</Link>
          <Link href="/" className={styles.navLink}>Phổ biến</Link>
          <Link href="/" className={styles.navLink}>Đã lưu</Link>
        </nav>
        <div className={styles.actions}>
          <button className={styles.searchBtn}>🔍 Tìm kiếm</button>
        </div>
      </div>
    </header>
  );
}
