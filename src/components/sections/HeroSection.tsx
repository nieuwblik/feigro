import { Link } from '@/lib/router-compat';
import { ArrowRight, Phone } from 'lucide-react';
import { PrimaryFlipButton, EmergencyFlipButton } from '@/components/buttons';
import { HeroData } from '@/types';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
interface HeroSectionProps extends HeroData {
  className?: string;
  /** Verticale uitsnede van de achtergrondfoto, bijv. '50% 15%' zodat een hoofd in beeld blijft. */
  objectPosition?: string;
}
export function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaHref,
  ctaVariant = 'primary',
  backgroundImage,
  highlightWordCount = 1,
  highlightPosition = 'end',
  className,
  objectPosition
}: HeroSectionProps) {
  const words = title.split(' ');

  // Support highlight at start or end of title
  const isStartHighlight = highlightPosition === 'start';
  const highlightText = isStartHighlight ? words.slice(0, highlightWordCount).join(' ') : words.slice(-highlightWordCount).join(' ');
  const mainText = isStartHighlight ? words.slice(highlightWordCount).join(' ') : words.slice(0, -highlightWordCount).join(' ');
  return <section className={cn('relative bg-black pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-48 lg:pb-24 px-4 md:px-6 overflow-hidden min-h-[70vh] md:min-h-[460px] lg:min-h-[540px] h-auto flex items-center', className)}>
    {/* Background Image with Overlay */}
    {/* Dit is de hero op elke dienstpagina - vrijwel altijd het LCP-element.
        loading="lazy" hoort hier NOOIT op: dat vertraagt precies de image die
        Core Web Vitals meet als Largest Contentful Paint. eager + fetchPriority
        "high" laat de browser 'm zo vroeg mogelijk ophalen. */}
    {backgroundImage && <div className="absolute inset-0 z-0">
      <img
        src={backgroundImage}
        alt={title}
        className="w-full h-full object-cover opacity-30"
        style={objectPosition ? { objectPosition } : undefined}
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
      <div className="absolute inset-0 bg-black/20"></div>
    </div>}

    <div className="container mx-auto relative z-10 text-left">
      <div className="max-w-5xl">
        <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="flex items-center gap-4 mb-6 md:mb-8">
          <span className="text-brand-green font-bold text-xs uppercase tracking-[0.3em]">Expertise</span>
        </motion.div>

        <motion.h1 initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1]
        }} className="text-white text-3xl md:text-4xl lg:text-5xl font-heading tracking-tighter leading-none mb-6 md:mb-10 uppercase">
          {isStartHighlight ? <>
            <span className="text-brand-green italic">{highlightText}</span>
            {mainText && <>
              {' '}{mainText}
            </>}
          </> : <>
            {mainText && <>
              {mainText} <br />
            </>}
            <span className="text-brand-green italic">{highlightText}</span>
          </>}
        </motion.h1>

        <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.1,
          ease: [0.16, 1, 0.3, 1]
        }} className="text-white/70 text-base md:text-lg lg:text-xl max-w-2xl leading-relaxed mb-8 md:mb-10 font-light">
          {subtitle}
        </motion.p>

        {ctaText && ctaHref && <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2,
          ease: [0.16, 1, 0.3, 1]
        }}>
          <Link to={ctaHref}>
            {ctaVariant === 'emergency' ? (
              <EmergencyFlipButton label={ctaText} icon={<Phone className="animate-pulse" />} />
            ) : (
              <PrimaryFlipButton label={ctaText} icon={<ArrowRight />} />
            )}
          </Link>
        </motion.div>}
      </div>
    </div>

    {/* Background Accents */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-green/10 blur-[120px] rounded-full translate-x-1/4 -z-0"></div>
  </section>;
}