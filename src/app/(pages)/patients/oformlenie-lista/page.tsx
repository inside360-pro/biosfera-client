import { SideBarMenu } from "@/app/components";
import Breadcrumbs from "@/app/components/Breadcrumbs/Breadcrumbs";
import { createTelLink } from "@/app/utils/normalizePhoneForTel";
import styles from "../style.module.scss";
import AppointmentButton from "./AppointmentButton";

const CLINIC_PHONE = "+7 (924) 722-99-70";

export const metadata = {
  title: "Оформление больничного листа",
  description: "Оформление больничного листа для пациентов",
};

export default async function Patients() {
  return (
    <main className="container">
      <Breadcrumbs secondLabel={"Оформление больничного листа"} />

      <div className={styles.page_wrapper}>
        <SideBarMenu />
        <div className={styles.content} id="section">
          <h1 className={styles.content__title}>
            Оформление больничного листа
          </h1>

          <div className={styles.info_page}>
            <p className={styles.info_text}>
              В медицинском центре «Биосфера ДВ» пациенты имеют возможность
              оформить листок нетрудоспособности (больничный лист) при наличии
              медицинских показаний.
            </p>

            <section className={styles.info_section}>
              <h2 className={styles.info_section_title}>Что взять с собой</h2>
              <ul className={styles.info_list}>
                <li>Паспорт или другой документ, удостоверяющий личность.</li>
                <li>СНИЛС.</li>
                <li>Выписки и результаты обследований, если они уже есть.</li>
              </ul>
              <p className={styles.info_text}>
                Приходите в день, когда вы не выходили на работу: от этого
                зависит дата начала нетрудоспособности. Если не уверены, с
                какого дня считать, позвоните до визита.
              </p>
              <p className={styles.info_text}>
                Электронный листок уходит в систему сам. Работодатель видит его
                у себя, вы — в личном кабинете на Госуслугах. Электронный листок
                нужен для назначения денежного пособия по нетрудоспособности,
                это юридически значимый документ.
              </p>
            </section>

            <section className={styles.info_section}>
              <h2 className={styles.info_section_title}>Как проходит приём</h2>
              <ol className={styles.info_ordered}>
                <li>
                  Записываетесь к врачу по телефону или через заявку на сайте.
                </li>
                <li>
                  Врач осматривает вас и фиксирует состояние в амбулаторной
                  карте.
                </li>
                <li>
                  При наличии показаний формируется электронный листок
                  нетрудоспособности.
                </li>
                <li>
                  Вы получаете номер листка и рекомендации. Закрытие — на
                  повторном приёме, в срок, который назначит врач.
                </li>
              </ol>
              <p className={styles.info_text}>
                Лечащий врач оформляет листок единолично на срок до 15
                календарных дней. Если нужно дольше, вопрос решает врачебная
                комиссия — об этом скажут заранее.
              </p>
              <p className={styles.info_highlight}>
                Онлайн-консультация не заменяет очный осмотр, если нужно открыть
                листок нетрудоспособности.
              </p>
            </section>

            <section className={styles.info_section}>
              <h2 className={styles.info_section_title}>Запись</h2>
              <div className={styles.info_contacts}>
                <p className={styles.info_clinic}>
                  Медицинский центр «Биосфера ДВ»
                </p>
                <p className={styles.info_text}>
                  г. Владивосток, пр-т 100-летия Владивостока, 84а, помещение 3н
                </p>
                <a
                  className={styles.info_phone}
                  href={createTelLink(CLINIC_PHONE)}
                >
                  {CLINIC_PHONE}
                </a>
                <p className={styles.info_text}>
                  Пн–пт 09:00–20:00, сб 11:00–16:00
                </p>
                <p className={styles.info_text}>
                  Остановка «Парк Победы» — 3 минуты пешком, «Русская» — 5
                  минут.
                </p>
                <p className={styles.info_text}>
                  Лицензия № Л041-01023-25/04107306 от 29.12.2025.
                </p>
                <AppointmentButton />
              </div>
            </section>

            <p className={styles.info_note}>
              Имеются противопоказания. Необходима консультация специалиста.
              Листок нетрудоспособности оформляется только при медицинских
              показаниях после осмотра врача.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
