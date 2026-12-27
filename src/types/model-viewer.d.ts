import type { DetailedHTMLProps, HTMLAttributes } from 'react'

type ModelViewerAttributes = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  src?: string
  alt?: string
  poster?: string
  exposure?: string
  'camera-controls'?: string | boolean
  'auto-rotate'?: string | boolean
  'auto-rotate-delay'?: string
  'rotation-per-second'?: string
  'shadow-intensity'?: string
  'shadow-softness'?: string
  'camera-orbit'?: string
  'min-camera-orbit'?: string
  'max-camera-orbit'?: string
  'field-of-view'?: string
  'interaction-prompt'?: string
  'touch-action'?: string
  loading?: string
  reveal?: string
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': ModelViewerAttributes
    }
  }
}
