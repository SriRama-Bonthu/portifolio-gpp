import { motion, useViewportScroll, useTransform } from 'framer-motion'

export default function ParallaxSection({ children, offset = 50 }) {
  const { scrollY } = useViewportScroll()
  const y = useTransform(scrollY, [0, 500], [0, offset])

  return (
    <motion.div style={{ y }}>
      {children}
    </motion.div>
  )
}
