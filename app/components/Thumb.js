// Video thumbnail with a play button. Shows an image when `image` is set,
// otherwise a neutral placeholder. If `href` is set the whole card is a link.

function PlayButton({ size = 62 }) {
  const inner = size * 0.29;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: 'rgba(244,241,234,0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)',
        }}
      >
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: `${inner}px solid #16130F`,
            borderTop: `${inner * 0.61}px solid transparent`,
            borderBottom: `${inner * 0.61}px solid transparent`,
            marginLeft: size * 0.08,
          }}
        />
      </div>
    </div>
  );
}

export default function Thumb({ image, href, ratio = '16/9', playSize = 62, children }) {
  const frame = (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: ratio,
        borderRadius: 14,
        overflow: 'hidden',
        background: 'var(--thumb)',
      }}
    >
      {image ? (
        <img
          src={image}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            color: 'var(--placeholder)',
            letterSpacing: '0.3px',
          }}
        >
          Add thumbnail
        </div>
      )}
      <PlayButton size={playSize} />
      {children}
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
        {frame}
      </a>
    );
  }
  return frame;
}
