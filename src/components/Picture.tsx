import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** Shown in the light theme instead, when there is one. */
  srcLight?: string;
  fetchPriority?: "high" | "low";
  "data-state"?: string;
};

/**
 * A picture that can change with the theme. CSS shows the one that matches. The
 * other is never downloaded, because lazy images that aren't displayed don't load.
 */
export function Picture({ src, alt, srcLight, ...rest }: Props) {
  const shared = { width: 1920, height: 1080, sizes: "(min-width: 57rem) 832px, calc(100vw - 3rem)", ...rest };
  if (!srcLight) return <Image {...shared} alt={alt} src={src} loading="lazy" />;

  return (
    <>
      <Image {...shared} alt={alt} src={src} loading="lazy" className="for-dark" />
      <Image {...shared} alt={alt} src={srcLight} loading="lazy" className="for-light" />
    </>
  );
}
