import Link from "next/link";
import styles from "@/components/header/header.module.css";
const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div>
        <Link href="/" className={styles.logo}>
          Cloud Hosting
        </Link>
      </div>
      <ul className={styles.navLinks}>
        <li className={styles.navItem}>
          <Link href="/">Home</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/articles">Articles</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/about">About</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/admin">Admin</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
