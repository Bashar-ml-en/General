// Serves WebP with a JPEG fallback; `src` is the path without extension.
export default function Picture({ src, alt, width, height, eager = false, className }) {
  return (
    <picture className={className}>
      <source srcSet={`${src}.webp`} type="image/webp" />
      <img
        src={`${src}.jpg`}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchpriority={eager ? 'high' : undefined}
      />
    </picture>
  );
}
