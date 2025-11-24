interface SelectionMarqueeProps {
  rect: { x: number; y: number; width: number; height: number } | null;
}

export const SelectionMarquee = ({ rect }: SelectionMarqueeProps) => {
  if (!rect) return null;
  const style = {
    left: rect.x,
    top: rect.y,
    width: rect.width,
    height: rect.height
  };
  return <div className="absolute border border-dashed border-white/50 bg-white/5" style={style} />;
};
