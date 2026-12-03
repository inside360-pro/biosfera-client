"use client";
import Image from "next/image";
import { type ComponentProps, useCallback, useEffect, useRef } from "react";
import {
  AnimateElement,
  ContentRenderer,
  SliderServices,
} from "@/app/components";
import Accordion from "@/app/components/Accordion/Accordion";
import type { ContentItem } from "@/app/components/ContentRenderer/ContentRenderer";
import Gallery from "@/app/sections/Gallery/Gallery";
import type { IncludesItemType, SliderItemType } from "@/app/types";
import styles from "./style.module.scss";

export interface SliderProps {
  items: SliderItemType[];
}

export interface RecomendationsItemType {
  id: number;
  title: string;
}

interface InfoBlockItem {
  id: number;
  title?: string;
  content?: ContentItem[];
}

type MediaFile = {
  url?: string;
  alt?: string;
};

type GalleryImage = {
  id: number;
  url?: string | null;
  image?: { url?: string | null } | null;
};

type ServiceEntry = {
  hero_title?: string;
  hero_description?: ContentItem[];
  hero_background?: MediaFile;
  services_slider?: SliderItemType[];
  includes_title?: string | null;
  includes_description?: string | null;
  items?: IncludesItemType[];
  section?: {
    title?: string;
    list?: RecomendationsItemType[];
    image?: MediaFile;
  };
  faq?: {
    list?: ComponentProps<typeof Accordion>["list"];
  } | null;
  gallery?: GalleryImage[];
  show_gallery?: boolean;
  InfoBlockList?: InfoBlockItem[];
  recomendations_image?: { alt?: string };
};

export type ServicePageData = {
  data?: ServiceEntry[] | null;
};

const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0MiIgaGVpZ2h0PSIxMTg5IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNjY2MiIC8+PC9zdmc+";

export default function ContentPage({ data }: { data: ServicePageData }) {
  const hero = data?.data?.[0];
  const sliderItems = hero?.services_slider ?? [];
  const includesTitle = hero?.includes_title;
  const includesList = hero?.items ?? [];
  const recomendations = hero?.section;
  const recommendationList = recomendations?.list ?? [];
  const faq = hero?.faq;
  const gallery = hero?.gallery ?? [];
  const showGallery = hero?.show_gallery;
  const heroImageUrl = hero?.hero_background?.url;
  const recommendationImageUrl = recomendations?.image?.url;
  const showRecommendations =
    Boolean(recomendations?.title) ||
    recommendationList.length > 0 ||
    Boolean(recommendationImageUrl);

  const infoBlockList = hero?.InfoBlockList;
  const infoBlocks =
    infoBlockList?.filter(
      (item): item is InfoBlockItem & { content: ContentItem[] } =>
        Boolean(item.content?.length),
    ) ?? [];

  const widgetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (widgetTimerRef.current !== null) {
        window.clearInterval(widgetTimerRef.current);
      }
    };
  }, []);

  const openMedflexRoundWidget = useCallback(() => {
    const clickWidgetButton = () => {
      const button = document.querySelector(
        ".medflex-round-widget__button",
      ) as HTMLElement | null;
      if (!button) return false;
      button.click();
      return true;
    };

    if (clickWidgetButton()) return;

    if (widgetTimerRef.current !== null) {
      window.clearInterval(widgetTimerRef.current);
    }

    let tries = 0;
    const maxTries = 20;
    const intervalMs = 100;

    widgetTimerRef.current = window.setInterval(() => {
      tries += 1;

      if (clickWidgetButton()) {
        if (widgetTimerRef.current !== null) {
          window.clearInterval(widgetTimerRef.current);
          widgetTimerRef.current = null;
        }
        return;
      }

      if (tries >= maxTries) {
        if (widgetTimerRef.current !== null) {
          window.clearInterval(widgetTimerRef.current);
          widgetTimerRef.current = null;
        }

        const dataEl = document.getElementById("medflexRoundWidgetData");
        const src = dataEl?.dataset?.src;
        if (!src) return;

        try {
          const url = new URL(src);
          url.searchParams.delete("isRoundWidget");
          url.searchParams.set("source", "3");
          window.open(url.toString(), "_blank", "noopener,noreferrer");
        } catch {
          window.open(src, "_blank", "noopener,noreferrer");
        }
      }
    }, intervalMs);
  }, []);

  return (
    <>
      <section className={`${styles.services__hero} ${styles.section}`}>
        {heroImageUrl ? (
          <div className={styles.services__hero_image}>
            <Image
              src={`${process.env.NEXT_PUBLIC_API_SERVER}${heroImageUrl}`}
              alt={hero?.hero_title ?? ""}
              width={1740}
              height={639}
              className="dsv-image"
              priority
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          </div>
        ) : null}

        <div className={styles.services__hero_wrapper}>
          <div className="container">
            <h2 className={styles.hero_title}>{hero?.hero_title}</h2>
            <ContentRenderer content={hero?.hero_description ?? []} />
          </div>

          <div className={styles.services__hero_button_wrapper}>
            <svg
              width="435"
              height="93"
              viewBox="0 0 435 93"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={styles.hero_button_bg}
            >
              <title>arrow-icon</title>
              <path
                d="M4.56609e-05 92.7208C7.18294 92.7043 21.4507 89.0879 21.4507 74.7209V47.7209C23.1173 32.0542 34.3507 0.620861 65.9507 0.220861C97.5507 -0.179139 275.784 0.054194 360.951 0.220861C375.784 0.387475 406.551 9.2207 410.951 43.2207V74.7207C411.435 80.5325 416.611 91.8802 433.294 92.2226L434.951 92.2207C434.386 92.2332 433.834 92.2337 433.294 92.2226L4.56609e-05 92.7208Z"
                fill="white"
              />
            </svg>

            <AnimateElement animationDelay={100}>
              <button
                className={styles.hero_button}
                onClick={openMedflexRoundWidget}
                type="button"
              >
                Записаться на прием
              </button>
            </AnimateElement>
          </div>
        </div>
      </section>

      {sliderItems.length > 0 && (
        <section className={styles.section}>
          <SliderServices items={sliderItems} />
        </section>
      )}

      {includesTitle && (
        <section className={`${styles.includes} ${styles.section}`}>
          <div className="container">
            <header className={styles.includes__header}>
              <h2
                className={styles.includes__title}
                // biome-ignore lint/security/noDangerouslySetInnerHtml: заголовок приходит из CMS
                dangerouslySetInnerHTML={{ __html: includesTitle }}
              />
              {hero?.includes_description ? (
                <p>{hero.includes_description}</p>
              ) : null}
            </header>

            <ul className={styles.includes__list}>
              {includesList.map((item, index) => (
                <li className={styles.includes__item} key={item.id}>
                  <span
                    className={`${styles.includes__item_number} text-gradient`}
                  >
                    {index + 1}
                  </span>
                  <p>{item?.title ?? ""}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {showRecommendations && (
        <section className={`${styles.recomendations} ${styles.section}`}>
          <div className="container">
            <h2
              className={styles.secton_title}
              // biome-ignore lint/security/noDangerouslySetInnerHtml: заголовок приходит из CMS
              dangerouslySetInnerHTML={{ __html: recomendations?.title ?? "" }}
            />

            <div className={styles.recomendations__wrapper}>
              <div className={styles.recomendations__block}>
                <ul className={styles.recomendations__list}>
                  {recommendationList.map((item) => (
                    <li key={item.id} className={styles.recomendations__item}>
                      <svg
                        width="25"
                        height="25"
                        viewBox="0 0 25 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <title>check-icon</title>
                        <path
                          d="M12.5 0.537109C5.89307 0.537109 0.537109 5.89307 0.537109 12.5C0.537109 19.1069 5.89307 24.4629 12.5 24.4629C19.1069 24.4629 24.4629 19.1069 24.4629 12.5C24.4629 5.89307 19.1069 0.537109 12.5 0.537109ZM11.0267 5.79829C11.0267 5.40896 11.1814 5.03558 11.4567 4.76028C11.732 4.48498 12.1053 4.33032 12.4947 4.33032C12.884 4.33032 13.2574 4.48498 13.5327 4.76028C13.808 5.03557 13.9627 5.40896 13.9627 5.79829V14.2978C13.9627 14.6871 13.808 15.0605 13.5327 15.3358C13.2574 15.6111 12.884 15.7658 12.4947 15.7658C12.1053 15.7658 11.732 15.6111 11.4567 15.3358C11.1814 15.0605 11.0267 14.6871 11.0267 14.2978V5.79829ZM13.7872 20.1325C13.4903 20.4254 13.1011 20.6063 12.6859 20.6446C12.2707 20.6829 11.855 20.5762 11.5096 20.3427C11.1641 20.1091 10.9103 19.7631 10.7912 19.3634C10.672 18.9638 10.695 18.5353 10.8562 18.1507C11.0174 17.7661 11.3068 17.4492 11.6752 17.2539C12.0436 17.0587 12.4683 16.997 12.8771 17.0795C13.2858 17.162 13.6534 17.3835 13.9172 17.7064C14.1811 18.0293 14.325 18.4336 14.3244 18.8506C14.3264 19.0896 14.2798 19.3264 14.1874 19.5467C14.0951 19.7671 13.9589 19.9664 13.7872 20.1325V20.1325Z"
                          fill="white"
                        />
                      </svg>
                      <p>{item.title}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.recomendations__image}>
                {recommendationImageUrl ? (
                  <Image
                    src={`${process.env.NEXT_PUBLIC_API_SERVER}${recommendationImageUrl}`}
                    alt={hero?.recomendations_image?.alt ?? "alt text"}
                    width={704}
                    height={608}
                    className="dsv-image"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </section>
      )}

      {showGallery && gallery.length > 0 && <Gallery images={gallery} />}

      {faq && (
        <section className={styles.section}>
          <div className="container">
            <header className={styles.faq__header}>
              <h2 className={styles.secton_title}>
                Часто задаваемые <span className="text-gradient">вопросы</span>
              </h2>
              <p>
                Если вы не нашли нужную информацию — вы всегда можете задать
                вопрос администратору или врачу
              </p>
            </header>
            <Accordion list={faq?.list ?? []} />
          </div>
        </section>
      )}

      {infoBlocks.length > 0 && (
        <section className={styles.section}>
          <ul>
            {infoBlocks.map((item) => (
              <li className={styles.info_section__item} key={item.id}>
                <div className="container">
                  {item.title ? (
                    <h2 className={styles.info_section__title}>{item.title}</h2>
                  ) : null}
                  <ContentRenderer content={item.content} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
