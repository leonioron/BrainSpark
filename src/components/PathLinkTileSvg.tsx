import type { PathTileKind } from '../utils/pathlink';

interface PathLinkTileSvgProps {
  kind: PathTileKind;
  rotation: number;
  energizedH: boolean;
  energizedV: boolean;
  energizedAll: boolean;
}

export function PathLinkTileSvg({
  kind,
  rotation,
  energizedH,
  energizedV,
  energizedAll,
}: PathLinkTileSvgProps) {
  const rot = ((rotation % 4) + 4) % 4;

  const trackFill = (active: boolean) => (active ? '#22C55E' : '#146B47');
  const innerLine = (active: boolean) => (active ? '#BBF7D0' : '#1E8A5D');
  const outline = '#0B2B1E';

  if (kind === 'bridge') {
    const horizOnTop = rot % 2 === 0;
    const vActive = energizedV || energizedAll;
    const hActive = energizedH || energizedAll;

    const verticalGroup = (
      <g>
        <rect x="30" y="0" width="40" height="100" fill={outline} />
        <rect x="34" y="0" width="32" height="100" fill={trackFill(vActive)} />
        <rect x="46" y="0" width="8" height="100" fill={innerLine(vActive)} opacity={vActive ? 0.85 : 0.35} />
      </g>
    );

    const horizontalGroup = (
      <g>
        <rect x="0" y="30" width="100" height="40" fill={outline} />
        <rect x="0" y="34" width="100" height="32" fill={trackFill(hActive)} />
        <rect x="0" y="46" width="100" height="8" fill={innerLine(hActive)} opacity={hActive ? 0.85 : 0.35} />
      </g>
    );

    return (
      <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden="true">
        <rect x="0" y="0" width="100" height="100" fill="#E5B339" />
        <rect x="2" y="2" width="96" height="96" fill="none" stroke="#F6D365" strokeWidth="2" opacity="0.55" />
        {horizOnTop ? (
          <>
            {verticalGroup}
            {/* Subtle shadow under overpass */}
            <rect x="26" y="26" width="48" height="48" fill="#061A12" opacity="0.35" />
            {horizontalGroup}
          </>
        ) : (
          <>
            {horizontalGroup}
            <rect x="26" y="26" width="48" height="48" fill="#061A12" opacity="0.35" />
            {verticalGroup}
          </>
        )}
      </svg>
    );
  }

  if (kind === 'straight') {
    const active = energizedAll;
    return (
      <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden="true">
        <rect x="0" y="0" width="100" height="100" fill="#E5B339" />
        <rect x="2" y="2" width="96" height="96" fill="none" stroke="#F6D365" strokeWidth="2" opacity="0.55" />
        <g transform={`rotate(${(rot % 2) * 90} 50 50)`}>
          <rect x="30" y="0" width="40" height="100" fill={outline} />
          <rect x="34" y="0" width="32" height="100" fill={trackFill(active)} />
          <rect x="46" y="0" width="8" height="100" fill={innerLine(active)} opacity={active ? 0.85 : 0.35} />
        </g>
      </svg>
    );
  }

  // Corner (90-degree blocky bend matching 16-bit style)
  const active = energizedAll;
  return (
    <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden="true">
      <rect x="0" y="0" width="100" height="100" fill="#E5B339" />
      <rect x="2" y="2" width="96" height="96" fill="none" stroke="#F6D365" strokeWidth="2" opacity="0.55" />
      <g transform={`rotate(${rot * 90} 50 50)`}>
        {/* Outer dark channel border */}
        <path d="M 30 0 L 30 70 L 100 70 L 100 30 L 70 30 L 70 0 Z" fill={outline} />
        {/* Main track channel */}
        <path d="M 34 0 L 34 66 L 100 66 L 100 34 L 66 34 L 66 0 Z" fill={trackFill(active)} />
        {/* Center highlight stripe */}
        <path
          d="M 46 0 L 46 54 L 100 54 L 100 46 L 54 46 L 54 0 Z"
          fill={innerLine(active)}
          opacity={active ? 0.85 : 0.35}
        />
      </g>
    </svg>
  );
}
