import Image from 'next/image';

/** The logo bird, cut into three layers so the wing can beat. */
export const BirdParts = ({ first }: { first?: boolean }) =>
  ['tail', 'head', 'wing'].map((part) => (
    <Image
      key={part}
      className={`bird__${part}`}
      src="/splash-bird.png"
      alt=""
      width={150}
      height={150}
      priority={first && part === 'wing'}
    />
  ));

/** Flies in once beside the hero invoice, then rests; still when the device asks for reduced motion. */
export const HeroBird = () => (
  <div className="bird" aria-hidden>
    <BirdParts first />
  </div>
);
