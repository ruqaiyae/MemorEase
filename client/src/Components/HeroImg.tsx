export function HeroImg() {
  return (
    <div className="w-[85%] mx-auto my-3">
      <img
        src="/mobile-hero.png"
        alt="MemorEase hero image"
        width={1792}
        height={1094}
        className="md:hidden"
      />
      <img
        src="/desktop-hero.png"
        alt="MemorEase hero image"
        width={3547}
        height={1141}
        className="hidden md:block"
      />
    </div>
  );
}
