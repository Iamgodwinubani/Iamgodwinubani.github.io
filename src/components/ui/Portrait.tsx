import Image from "next/image";

type PortraitProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** CSS object-position, to keep the subject in frame */
  position?: string;
};

/** A 4:5 photograph. */
export function Portrait({ src, alt, className = "", priority, position = "50% 50%" }: PortraitProps) {
  return (
    <div className={`relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-bg-2 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
