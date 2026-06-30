import Image from "next/image";

export default function IamgeDisplay() {
  return (
    <div>
      <Image
        alt="family"
        src="https://media.istockphoto.com/id/183412466/photo/eastern-bluebirds-male-and-female.jpg?s=2048x2048&w=is&k=20&c=9MCViNksY1dyiWNKDzoLkd7pPbzclBfx8Fm5kSOEBck="
        height={500}
        width={700}
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
      />
    </div>
  );
}
