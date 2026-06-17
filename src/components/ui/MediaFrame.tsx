import Image from "next/image";
import { Molecule } from "./Molecule";
import { Icon, type IconName } from "./Icon";
import styles from "./MediaFrame.module.scss";

type MediaFrameProps = {
  /** proporção (ex.: "4/5", "16/10", "1/1") */
  ratio?: string;
  tone?: "teal" | "deep" | "light" | "accent";
  icon?: IconName;
  /** rótulo discreto da imagem pretendida (E4 bridge). Vazio = sem legenda. */
  caption?: string;
  /** quando definido, renderiza a foto real cobrindo o frame */
  src?: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * Frame de mídia premium. Com `src`, exibe a foto autoral (E4/GPT bridge)
 * cobrindo o frame; sem `src`, cai numa composição abstrata (gradiente + molécula).
 */
export function MediaFrame({
  ratio = "4/5",
  tone = "teal",
  icon = "flask",
  caption,
  src,
  alt = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
}: MediaFrameProps) {
  return (
    <div
      className={[styles.frame, styles[tone], className].filter(Boolean).join(" ")}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={styles.img} />
      ) : (
        <>
          <Molecule className={styles.molecule} />
          <div className={styles.silhouette}>
            <Icon name={icon} size={64} />
          </div>
          <div className={styles.sheen} />
        </>
      )}
      {caption && <span className={styles.caption}>{caption}</span>}
    </div>
  );
}
