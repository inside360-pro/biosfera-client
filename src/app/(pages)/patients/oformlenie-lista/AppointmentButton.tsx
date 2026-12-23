"use client";

import { usePopupStore } from "@/app/store/popupStore";
import styles from "../style.module.scss";

export default function AppointmentButton() {
  const { togglePopupState } = usePopupStore();

  return (
    <button
      type="button"
      className={styles.info_button}
      onClick={togglePopupState}
    >
      Записаться на приём
    </button>
  );
}
