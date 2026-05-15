const TopBar = () => (
  <div className="fixed top-0 inset-x-0 z-40 flex justify-end px-5 py-4 pointer-events-none">
    <div className="pointer-events-auto flex items-center gap-2 bg-foreground/90 backdrop-blur-sm rounded-full pl-5 pr-1.5 py-1.5 shadow-lg">
      <span className="text-ivory text-sm font-cinzel">Buy Now</span>
      <span className="bg-ivory text-foreground text-xs font-cinzel rounded-full px-3 py-1.5">INR 3999</span>
    </div>
  </div>
);

export default TopBar;
