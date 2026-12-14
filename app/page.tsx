import Link from "next/link";
import Image from "next/image";
import { FaYoutube } from "react-icons/fa";

const letters: { char: string; font: string; grad: string; extra?: string }[] =
  [
    { char: "B", font: "font-alfa", grad: "grad-red" },
    { char: "o", font: "font-alfa", grad: "grad-metal" },
    { char: "o", font: "font-luckiest", grad: "grad-orange" },
    { char: "T", font: "font-lilita", grad: "grad-pink" },
    { char: "L", font: "font-lilita", grad: "grad-red" },
    {
      char: "e",
      font: "font-pixel",
      grad: "grad-orange",
      extra: "text-[1.4em] font-bold leading-none [--stroke:0.065em]",
    },
    { char: "G", font: "font-alfa", grad: "grad-metal" },
  ];

export default function Home() {
  return (
    <>
      <h1 className="text-8xl m-auto mt-20 mb-0 tracking-wide">
        <Image
          src="/channels4_profile.jpg"
          alt="Bootleg logo"
          width={150}
          height={0}
          className="mx-auto mb-5 inline-block mr-6"
        />
        {letters.map(({ char, font, grad, extra = "" }, i) => (
          <span
            key={i}
            data-text={char}
            className={`logo-letter ${font} ${grad} ${extra} px-[0.04em]`}
          >
            {char}
          </span>
        ))}
      </h1>
      <div className="mx-auto mt-5 text-center text-lg max-w-[40ch] border-2 border-black rounded-lg p-5 bg-linear-to-bl from-amber-200 to-white backdrop-blur-sm">
        Hi! We are Bootleg, a geometry dash content group of 10 people. We play
        geometry dash, make geometry dash content, and have fun doing it.
        <br />
        <br />
        This website is a work in progress, and will be updated eventually.
      </div>
      <Link
        href="https://www.youtube.com/@BootlegSGGD?sub_confirmation=1"
        className="border-2 border-black mx-auto mt-5 text-center bg-red-500 p-5 rounded-lg text-white text-xl flex items-center justify-center hover:bg-red-700 transition-colors"
      >
        <FaYoutube className="mr-2 inline-block" />
        Youtube (subscribe)
      </Link>
    </>
  );
}
