import { motion, animate } from 'framer-motion';
import { useRef, useState } from 'react';

interface Props {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export default function CountUp({ to, suffix = '', duration = 1.2, className }: Props) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  return (
    <motion.span
      className={className}
      viewport={{ once: true, amount: 0.6 }}
      onViewportEnter={() => {
        if (started.current) return;
        started.current = true;
        animate(0, to, {
          duration,
          ease: 'easeOut',
          onUpdate: (v) => setValue(Math.round(v)),
        });
      }}
    >
      {value}
      {suffix}
    </motion.span>
  );
}
