import Image from "next/image";

export function GalleryGrid({ images }) {
  const loopImages = [...images, ...images];

  return (
    <div className="space-y-4 overflow-hidden">
      <div className="marquee-track gap-4">
        {loopImages.map((image, index) => (
          <div key={`row1-${image}-${index}`} className="relative h-[240px] w-[300px] shrink-0 overflow-hidden border-2 border-black bg-white">
            <Image src={image} alt="Projet RMS" fill sizes="300px" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="marquee-track marquee-reverse gap-4">
        {loopImages.map((image, index) => (
          <div key={`row2-${image}-${index}`} className="relative h-[240px] w-[300px] shrink-0 overflow-hidden border-2 border-black bg-white">
            <Image src={image} alt="Projet RMS" fill sizes="300px" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
