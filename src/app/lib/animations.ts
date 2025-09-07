import { Variants } from 'framer-motion'

export const fadeInUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}

export const slideInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 100,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -100,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

export const staggerContainer: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
}

export const scaleUp: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}

export const bounce: Variants = {
  hidden: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
      type: "spring",
      stiffness: 500,
      damping: 15
    }
  }
}

export const rotate: Variants = {
  hidden: {
    opacity: 0,
    rotate: -180,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  visible: {
    opacity: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

export const flip: Variants = {
  hidden: {
    opacity: 0,
    rotateX: -90,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

export const pageTransition: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
}

// Animation presets for common use cases
export const animationPresets = {
  hero: {
    initial: "hidden",
    animate: "visible",
    variants: fadeInUp
  },
  card: {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, margin: "-50px" },
    variants: fadeInUp
  },
  section: {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, margin: "-100px" },
    variants: fadeInUp
  },
  button: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 400, damping: 17 }
  },
  image: {
    whileHover: { scale: 1.1 },
    transition: { duration: 0.3 }
  }
}

// Utility function to create staggered animations
export const createStagger = (delay: number = 0.1): Variants => ({
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: delay
    }
  }
})

// Utility function to combine multiple animations
export const combineAnimations = (...animations: Variants[]): Variants => {
  return animations.reduce((combined, current) => ({
    hidden: { ...combined.hidden, ...current.hidden },
    visible: { ...combined.visible, ...current.visible }
  }), { hidden: {}, visible: {} })
}