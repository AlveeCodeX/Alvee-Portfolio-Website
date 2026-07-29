import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  animate,
} from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 24,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: React.ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const MotionTag = motion(Tag);
  return (
    <MotionTag
      ref={ref}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: reduceMotion ? 0 : 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export function SplitText({ text, className }: { text: string; className?: string }) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
          <motion.span
            className="inline-block"
            initial={reduceMotion ? false : { y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.05 * i,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v).toString() + suffix);
  useEffect(() => {
    if (inView) {
      const controls = animate(mv, to, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
      return () => controls.stop();
    }
  }, [inView, to, mv]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function PageHeader({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative border-b border-navy/10 pb-16 pt-8 md:pb-24">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex items-baseline gap-4 font-mono-meta text-navy/50">
          <span>{index}</span>
          <span className="h-px w-12 bg-navy/30" />
          <span>Alvi Hossain</span>
        </div>
        <h1 className="mt-8 font-display text-[16vw] leading-[0.88] text-navy md:text-[9vw]">
          <SplitText text={title} />
        </h1>
        {intro && (
          <Reveal delay={0.2} className="mt-8 max-w-2xl text-lg text-navy/70 md:text-xl">
            {intro}
          </Reveal>
        )}
      </div>
    </section>
  );
}
