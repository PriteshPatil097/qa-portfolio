/** Lightweight animated background: CSS-only blobs + grid, no JS loop. */
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] animate-float rounded-full bg-accent/30 blur-[120px]" />
      <div className="absolute -right-24 top-40 h-[26rem] w-[26rem] animate-float rounded-full bg-accent-cyan/20 blur-[120px] [animation-delay:-3s]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-float rounded-full bg-accent-pink/20 blur-[110px] [animation-delay:-5s]" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />
    </div>
  )
}
