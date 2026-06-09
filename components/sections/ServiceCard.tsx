import Image from "next/image";

interface ServiceCardProps {
  title: string;
  body: string;
  iconSrc?: string;
  iconAlt?: string;
  accent?: 'fire' | 'ice' | 'default';
}

export default function ServiceCard({ title, body, iconSrc, iconAlt, accent = 'default' }: ServiceCardProps) {
  const accentClass = 
    accent === 'fire' ? 'border-accent-fire text-accent-fire' : 
    accent === 'ice' ? 'border-accent-ice text-accent-ice' : 
    'border-accent-wood text-accent-wood';

  const iconBg = 
    accent === 'fire' ? 'bg-accent-fire/10' : 
    accent === 'ice' ? 'bg-accent-ice/10' : 
    'bg-accent-wood/10';

  return (
    <div className={`card p-7 flex flex-col h-full border-l-4 ${accent === 'fire' ? 'border-accent-fire' : accent === 'ice' ? 'border-accent-ice' : 'border-accent-wood'} group hover:-translate-y-0.5 transition-all`}>
      {iconSrc && (
        <div className={`mb-5 h-12 w-12 relative flex-shrink-0 rounded-2xl ${iconBg} p-2.5 group-hover:scale-105 transition-transform`}>
          <Image
            src={iconSrc}
            alt={iconAlt || title}
            fill
            className="object-contain p-1"
          />
        </div>
      )}
      <h3 className={`font-semibold text-[21px] tracking-[-0.01em] mb-3 text-foreground group-hover:${accent === 'fire' ? 'text-accent-fire' : accent === 'ice' ? 'text-accent-ice' : 'text-accent-wood'} transition-colors`}>
        {title}
      </h3>
      <p className="text-[15px] text-muted leading-relaxed flex-1">{body}</p>
      <div className={`mt-3 h-0.5 w-8 ${accent === 'fire' ? 'bg-accent-fire' : accent === 'ice' ? 'bg-accent-ice' : 'bg-accent-wood'} opacity-60 group-hover:opacity-100 group-hover:w-12 transition-all`} />
    </div>
  );
}
