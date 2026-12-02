/** A drawing dimension line: |—— label ——|. Animated by PageMotion ([data-dimension]). */
export function Dimension({ label, className = "", bg }: { label?: string; className?: string; bg?: string }) {
  return (
    <div data-dimension className={`dim ${className}`} style={bg ? ({ ["--dim-bg" as string]: bg } as React.CSSProperties) : undefined}>
      <span data-dim-tick="l" />
      <span data-dim-rule />
      <span data-dim-tick="r" />
      {label ? <span data-dim-label>{label}</span> : null}
    </div>
  );
}
