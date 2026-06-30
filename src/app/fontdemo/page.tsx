import { Oswald } from "next/font/google";

const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
});

export default function FontDemo() {
  return (
    <div>
      {/* <h1 style={{ fontFamily: "Oswald", fontWeight: "100" }}>
        This is without google font
      </h1> */}
      <h1 className={oswald.className}>Hii welcome to font optimization</h1>
    </div>
  );
}
