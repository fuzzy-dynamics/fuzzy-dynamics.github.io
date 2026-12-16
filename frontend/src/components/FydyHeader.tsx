import { Link } from "react-router-dom";

export function FydyHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 py-3 sm:py-4">
        <Link
          to="/"
          className="flex w-fit items-center gap-[0.45em] text-[18px] leading-none text-[#201e1f] sm:text-xl sm:leading-none"
          style={{ fontFamily: '"Avenir Next", Inter, "Helvetica Neue", sans-serif' }}
        >
          <img
            src="/fuzzy-dynamics-mark-black-square.svg"
            alt=""
            width={28}
            height={28}
            className="size-7 shrink-0 sm:size-8"
          />
          <span className="whitespace-nowrap font-medium">FYDY</span>
        </Link>
      </div>
    </header>
  );
}
