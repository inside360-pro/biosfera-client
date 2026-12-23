import { notFound } from "next/navigation";
import { SideBarMenu } from "@/app/components";
import Breadcrumbs from "@/app/components/Breadcrumbs/Breadcrumbs";
import fetchData from "@/app/utils/fetchData";
import { createTelLink } from "@/app/utils/normalizePhoneForTel";
import styles from "../style.module.scss";
import OrderCertificateButton from "./OrderCertificateButton";

type PageResponse = {
  data: {
    meta_title: string;
    meta_descpiption: string;
    title: string;
    [key: string]: any; // any type for any key
  };
};

const apiUrl = `/api/stranicza-paczientam?populate=*`;
const CLINIC_EMAIL = "info.biosfera_dv@mail.ru";
const CLINIC_PHONE = "+7 (924) 722-99-70";
const APPLICATION_FORM_NAME = "Заявление о получение налогового вычета.docx";
const APPLICATION_FORM_HREF = `/docs/${encodeURIComponent(APPLICATION_FORM_NAME)}`;

export async function generateMetadata() {
  const page = await fetchData<PageResponse>(apiUrl);

  return {
    title: `${page?.data?.meta_title}`,
    description: page?.data?.meta_descpiption ?? "",
    openGraph: {
      title: `${page?.data?.meta_title}`,
      description: page?.data?.meta_descpiption ?? "",
    },
  };
}

export default async function Patients() {
  let page: PageResponse | null = null;

  try {
    page = await fetchData<PageResponse>(apiUrl);
  } catch (error) {
    console.error("Ошибка при загрузке данных:", error);
  }

  if (!page?.data) {
    return notFound();
  }
  return (
    <main className="container">
      <Breadcrumbs secondLabel={page?.data?.title ?? "Пациентам"} />

      <div className={styles.page_wrapper}>
        <SideBarMenu />
        <div className={styles.content} id="section">
          <h1 className={styles.content__title}>
            Документы на налоговый вычет
          </h1>

          <div className={styles.info_page}>
            <h2 className={styles.info_lead}>
              Вы оплатили лечение — часть налога можно вернуть
            </h2>
            <p className={styles.info_text}>
              Вы уже заплатили за приём, обследование или консультацию. Если с
              вашего дохода удерживают НДФЛ, часть этих денег государство
              возвращает.
            </p>
            <p className={styles.info_highlight}>
              До 13% от оплаты. По обычным услугам это не больше
              19&nbsp;500&nbsp;₽ в год, если других социальных вычетов не было и
              налог платился по ставке 13%. Точная сумма зависит от вашего НДФЛ.
            </p>

            <section className={styles.info_section}>
              <h2 className={styles.info_section_title}>Кому подходит</h2>
              <ul className={styles.info_list}>
                <li>
                  Есть доход, с которого уплачен НДФЛ: зарплата, договор, другой
                  налогооблагаемый доход.
                </li>
                <li>
                  Лечились сами или оплатили лечение:
                  <ul className={styles.info_sublist}>
                    <li>супруга;</li>
                    <li>
                      ребёнка (детям, в том числе усыновлённым, в возрасте до 18
                      лет; до 24 лет, если дети, в том числе усыновлённые,
                      обучаются по очной форме в организациях, осуществляющих
                      образовательную деятельность);
                      <ul className={styles.info_sublist}>
                        <li>
                          подопечным в возрасте до 18 лет, в том числе бывшим
                          подопечным в возрасте до 24 лет после прекращения
                          опеки или попечительства, если указанные граждане
                          обучаются по очной форме в организациях,
                          осуществляющих образовательную деятельность;
                        </li>
                        <li>
                          расходы на лечение детей, в том числе усыновлённых, и
                          бывших подопечных в возрасте от 18 до 24 лет
                          учитываются в отношении доходов, полученных начиная с
                          2022 года;
                        </li>
                      </ul>
                    </li>
                    <li>родителя.</li>
                  </ul>
                </li>
              </ul>
            </section>

            <section className={styles.info_section}>
              <h2 className={styles.info_section_title}>
                Как заказать справку
              </h2>
              <p className={styles.info_text}>
                Подать заявление лично в клинике или направить по электронной
                почте{" "}
                <a className={styles.info_link} href={`mailto:${CLINIC_EMAIL}`}>
                  {CLINIC_EMAIL}
                </a>
                {" — "}
                <a
                  className={styles.info_link}
                  href={APPLICATION_FORM_HREF}
                  download={APPLICATION_FORM_NAME}
                >
                  скачать бланк заявления
                </a>
                .
              </p>
              <p className={styles.info_text}>
                Срок подготовки документов — 14 календарных дней. Срок может
                быть увеличен до 30 календарных дней в связи с высокой
                нагрузкой.
              </p>
              <p className={styles.info_text}>
                Информация о готовности справки поступит в виде звонка либо
                СМС-сообщения на номер телефона, указанный пациентом.
              </p>
            </section>

            <div className={styles.info_contacts}>
              <p className={styles.info_clinic}>
                Медицинский центр «Биосфера ДВ»
              </p>
              <p className={styles.info_text}>
                Владивосток, проспект 100-летия Владивостока, 84а, помещение 3н
              </p>
              <a
                className={styles.info_phone}
                href={createTelLink(CLINIC_PHONE)}
              >
                {CLINIC_PHONE}
              </a>
              <OrderCertificateButton />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
