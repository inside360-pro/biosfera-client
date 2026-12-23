"use client";

import { usePopupStore } from "@/app/store/popupStore";
import styles from "../style.module.scss";

export default function OrderCertificateButton() {
  const { togglePopupState } = usePopupStore();

  return (
    <button
      type="button"
      className={styles.info_button}
      onClick={togglePopupState}
    >
      Заказать справку
    </button>
  );
}
