import { FALLBACK_SRC, localPhoto } from "../data/images";

export default function SmartImage({
  id,
  alt,
  className = "",
  eager = false,
  large = false,
  width,
  height,
}) {
  const handleError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_SRC;
  };

  return (
    <img
      src={localPhoto(id, large)}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
}
