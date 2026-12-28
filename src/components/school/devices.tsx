import Image from "next/image";

// A phone and a laptop with a photo of the real screen in it. They are as wide as the box you give them; all their
// other sizes follow from that width.
type Props = { screen: string; alt?: string; sizes: string; className?: string; preload?: boolean };

export function Phone({ screen, alt = "", sizes, className = "", preload }: Props) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="rounded-[14.5cqw] bg-[#0f1518] p-[3.2cqw]">
        <Image src={`/school/${screen}.avif`} alt={alt} width={640} height={1391} sizes={sizes} preload={preload} className="block aspect-[640/1385] w-full rounded-[11.5cqw] object-cover object-top" />
      </div>
    </div>
  );
}

export function Laptop({ screen, alt = "", sizes, className = "", preload, children }: Props & { children?: React.ReactNode }) {
  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="mx-[7cqw] rounded-t-[2.6cqw] bg-[#0f1518] p-[1.5cqw]">
        <div className="relative aspect-[16/10] w-full">
          {children ?? <Image src={`/school/${screen}.avif`} alt={alt} fill sizes={sizes} preload={preload} className="rounded-[1.2cqw] object-cover" />}
        </div>
      </div>
      <div className="h-[2.6cqw] rounded-t-[0.5cqw] rounded-b-[2cqw] bg-[#dfe5e8]" />
    </div>
  );
}
