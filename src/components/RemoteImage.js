import React, { useEffect, useMemo, useState } from 'react'

export default function RemoteImage({
  src,
  srcSet,
  sizes,
  alt,
  fallback,
  loading = 'lazy',
  decoding = 'async',
  className,
  // opt-in if you actually need these:
  referrerPolicy, // e.g., 'no-referrer'
  crossOrigin,    // e.g., 'anonymous'
  ...rest
}) {
  const [useFallback, setUseFallback] = useState(false)
  const [triedFallback, setTriedFallback] = useState(false)

  // Reset when primary src changes
  useEffect(() => {
    setUseFallback(false)
    setTriedFallback(false)
  }, [src])

  // Compute props based on whether fallback is in use
  const imgProps = useMemo(() => {
    if (useFallback && typeof fallback === 'string') {
      return {
        src: fallback,
        // Important: drop srcSet/sizes when using fallback
        srcSet: undefined,
        sizes: undefined,
      }
    }
    return { src, srcSet, sizes }
  }, [useFallback, src, srcSet, sizes, fallback])

  // If fallback is a React node, render it when in fallback mode
  if (useFallback && React.isValidElement(fallback)) {
    return fallback
  }

  return (
    <img
      className={className}
      alt={alt}
      loading={loading}
      decoding={decoding}
      {...imgProps}
      {...(referrerPolicy ? { referrerPolicy } : {})}
      {...(crossOrigin ? { crossOrigin } : {})}
      onError={(e) => {
        // Try string fallback once
        if (!triedFallback && typeof fallback === 'string' && e.currentTarget.src !== fallback) {
          setTriedFallback(true)
          setUseFallback(true)
          return
        }
        // Prevent loops if fallback also fails
        e.currentTarget.onerror = null
      }}
      {...rest}
    />
  )
}
