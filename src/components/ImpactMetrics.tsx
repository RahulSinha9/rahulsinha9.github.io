import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { IMPACT_METRICS, type ImpactMetric } from '../data/portfolio';

function AnimatedNumber({ metric, active }: { metric: ImpactMetric; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(metric.value * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, metric.value]);

  const formatted = metric.decimals
    ? display.toFixed(metric.decimals)
    : Math.round(display).toString();

  return (
    <span className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight gradient-text tabular-nums leading-none">
      {metric.prefix ?? ''}
      {active ? formatted : '0'}
      {metric.suffix}
    </span>
  );
}

export function ImpactMetrics() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  return (
    <section
      aria-label="Impact metrics"
      className="relative py-12 sm:py-16 border-y border-slate-800/80 bg-[#0D1524]/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {IMPACT_METRICS.map((metric, idx) => {
            const isLastMobile = idx === IMPACT_METRICS.length - 1;
            return (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative rounded-2xl px-4 py-6 sm:py-7 glass-card glass-card-hover gradient-border-subtle text-center flex flex-col items-center justify-center ${
                  isLastMobile
                    ? 'col-span-2 justify-self-center w-[calc(50%-0.5rem)] sm:col-span-1 sm:justify-self-auto sm:w-auto'
                    : ''
                }`}
              >
                <AnimatedNumber metric={metric} active={inView} />
                <p className="mt-3 text-sm font-medium text-[#91A0B8] tracking-wide">
                  {metric.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
