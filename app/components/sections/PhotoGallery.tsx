import Image from 'next/image';

const galleryImages = [
  { src: '/photos/wedding.jpg', alt: 'Wedding photo' },
  { src: '/photos/wedding-quirky.jpg', alt: 'Wedding quirky photo' },
  { src: '/photos/korsika.jpg', alt: 'Korsika photo' },
  { src: '/photos/lipari.jpg', alt: 'Lipari photo' },
];

export default function PhotoGallery() {
  return (
    <section className="bg-white py-12" id="gallery">
      <div className="flex flex-col gap-4">
        {galleryImages.map((image, index) => (
          <div key={index} className="relative aspect-square w-full">
            <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="100vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
