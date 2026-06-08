import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div>
          <h3 className={styles.logo}>Tech<span>News</span></h3>
          <p className={styles.desc}>Cập nhật tin tức công nghệ nhanh chóng, chính xác và chuyên sâu.</p>
        </div>
        <div className={styles.links}>
          <a href="#">Về chúng tôi</a>
          <a href="#">Điều khoản</a>
          <a href="#">Bảo mật</a>
          <a href="#">Liên hệ</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; 2026 TechNews. All rights reserved.</p>
      </div>
    </footer>
  );
}
