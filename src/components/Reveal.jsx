import { motion } from 'framer-motion'

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1]

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  as = 'div',
}) {
  if (typeof IntersectionObserver === 'undefined') {
    const FallbackTag = as
    return <FallbackTag className={className}>{children}</FallbackTag>
  }

  const Component = motion[as] || motion.div

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE, delay }}
      className={className}
    >
      {children}
    </Component>
  )
}
