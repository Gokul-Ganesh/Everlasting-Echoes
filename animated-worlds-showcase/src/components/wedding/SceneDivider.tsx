const SceneDivider = ({ label }: { label?: string }) => (
  <div className="flex items-center justify-center gap-4 my-2" aria-hidden>
    <span className="h-px w-16 bg-gradient-to-r from-transparent to-primary/60" />
    <span className="text-primary text-xl">✦</span>
    {label && <span className="font-sans-elegant text-[10px] text-primary/80">{label}</span>}
    <span className="text-primary text-xl">✦</span>
    <span className="h-px w-16 bg-gradient-to-l from-transparent to-primary/60" />
  </div>
);
export default SceneDivider;
