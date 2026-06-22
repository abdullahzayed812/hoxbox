import { worldColor } from "../lib/utils";

interface Props { world: string; }
export function WorldBadge({ world }: Props) {
  const color = worldColor(world);
  return (
    <span className="badge" style={{ background: `${color}18`, color, border: `1px solid ${color}33` }}>
      {world}
    </span>
  );
}
