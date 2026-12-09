import Image from 'next/image';

const sampleBrandLogos = [
  { name: 'Ring', slug: 'ring' },
  { name: 'Apple', slug: 'apple' },
  { name: 'Nike', slug: 'nike' },
  { name: 'Spotify', slug: 'spotify' },
  { name: 'Shopify', slug: 'shopify' },
] as const;

const sizes = {
  sm: 'h-11 w-11 rounded-xl',
  md: 'h-14 w-14 rounded-2xl text-lg',
  lg: 'h-20 w-20 rounded-3xl text-2xl',
};

export function DemoBusinessLogo({
  companyName,
  logo,
  size = 'md',
}: {
  companyName: string;
  logo?: string | null;
  size?: keyof typeof sizes;
}) {
  const nameHash = Array.from(companyName).reduce((sum, character) => sum + character.charCodeAt(0), 0);
  const sampleBrand = sampleBrandLogos[nameHash % sampleBrandLogos.length];

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-border bg-white p-2 shadow-sm ${sizes[size]}`}
    >
      {logo ? (
        <Image src={logo} alt={`${companyName} logo`} fill sizes="80px" unoptimized className="object-contain p-2" />
      ) : (
        <Image
          src={`https://cdn.simpleicons.org/${sampleBrand.slug}`}
          alt={`${sampleBrand.name} logo sample, unrelated to ${companyName}`}
          width={36}
          height={36}
          unoptimized
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
