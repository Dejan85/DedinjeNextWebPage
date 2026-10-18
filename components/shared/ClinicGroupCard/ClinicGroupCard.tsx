import React from "react";
import { Link } from "@/i18n/navigation";
import styles from "./ClinicGroupCard.module.css";

interface ClinicGroupChild {
  title: string;
  href: string;
  icon?: string;
}

interface ClinicGroupCardProps {
  icon: string;
  title: string;
  subtitle?: string;
  /** Ako je zadat, naslov klinike je klikabilan (vodi na stranicu klinike). */
  href?: string;
  items: ClinicGroupChild[];
}

export const ClinicGroupCard: React.FC<ClinicGroupCardProps> = ({
  icon,
  title,
  subtitle,
  href,
  items,
}) => {
  const head = (
    <>
      <div className={styles.icon}>
        <i className={icon}></i>
      </div>
      <div className={styles.headText}>
        <h3 className={styles.title}>{title}</h3>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {href && (
        <div className={styles.arrow}>
          <i className="fas fa-arrow-right"></i>
        </div>
      )}
    </>
  );

  return (
    <div className={styles.group}>
      {href ? (
        <Link href={href} className={`${styles.head} ${styles.headLink}`}>
          {head}
        </Link>
      ) : (
        <div className={styles.head}>{head}</div>
      )}
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={styles.item}>
              <i className={item.icon ?? "fas fa-angle-right"} aria-hidden />
              <span>{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
