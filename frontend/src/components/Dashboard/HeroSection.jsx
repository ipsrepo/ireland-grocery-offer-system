import {formatToday} from '../../utils/formatters.js';

export default function HeroSection() {
    return (
        <section
            className="relative flex min-h-[270px] items-center justify-between overflow-hidden px-[3.5%] py-8 lg:pr-[9%]">
            <div className="relative z-10">
                <div className="section-eyebrow">
                    <span className="mr-1 text-sm text-coral">✳</span> THIS WEEK’S GROCERY DEALS
                </div>
                <h1 className="mb-3 mt-4 font-display text-[clamp(38px,4.6vw,58px)] font-extrabold leading-[1.07] tracking-[-3px] text-leaf-900">
                    Shop smarter.
                    <br/>
                    <span className="text-leaf-500">Save on your shop.</span>
                </h1>
                <p className="mb-5 text-sm text-hero-copy">
                    Compare this week’s prices from Ireland’s favourite supermarkets.
                </p>
                <div className="flex items-center gap-3 text-[11px] text-hero-meta">
          <span className="flex items-center gap-2">
            <span className="h-[7px] w-[7px] rounded-full bg-fresh"/>
            Updated daily
          </span>
                    <span className="h-[3px] w-[3px] rounded-full bg-dot"/>
                    <span>{formatToday()}</span>
                </div>
            </div>

            <div
                className="absolute -bottom-9 -right-[85px] grid h-[235px] w-[330px] scale-[.7] place-items-center opacity-60 sm:relative sm:bottom-auto sm:right-auto sm:ml-[-20px] sm:scale-[.82] sm:opacity-100 lg:mr-[1%] lg:scale-[.9]"
                aria-hidden="true"
            >
                <div className="absolute right-[53px] top-[17px] h-[220px] w-[220px] rounded-full bg-hero-orb"/>
                <div className="relative z-[1] rotate-[-8deg] text-[96px] drop-shadow-hero">
                    🥑<span className="absolute -left-2 -top-7 text-[62px]">🍋</span>
                    <span className="absolute -right-4 -top-4 text-[62px]">🥬</span>
                    <span className="absolute right-10 -top-7 text-[62px]">🍓</span>
                </div>
                <span
                    className="absolute left-0 top-[31px] z-[2] -rotate-[5deg] rounded-full bg-hero-caption px-3 py-2.5 font-display text-[10px] font-bold text-hero-caption-ink shadow-card">
          little wins, big savings
        </span>
                <span
                    className="absolute bottom-[30px] right-0 z-[2] rotate-[3deg] rounded-full bg-hero-caption px-3 py-2.5 font-display text-[10px] font-bold text-hero-caption-ink shadow-card">
          Good things are in season ↗
        </span>
                <span className="absolute right-5 top-[51px] text-[25px] text-hero-accent">
          ✳
        </span>
            </div>
        </section>
    );
}
