import { useState } from "react";

export const ImageGallery = ({ images = [], name }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!images.length) {
    return (
      <div className="h-96 flex items-center justify-center rounded-2xl bg-slate-100">
        No image available
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="overflow-hidden rounded-3xl">
        <img
          src={images[selectedImage]}
          alt={name}
          className="h-[420px] w-full object-cover"
        />
      </div>

      {/* Thumbnail Images */}
      <div className="grid grid-cols-5 gap-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`overflow-hidden rounded-xl border-2 ${
              selectedImage === index
                ? "border-orange-500"
                : "border-transparent"
            }`}
          >
            <img
              src={image}
              alt={`${name}-${index}`}
              className="h-20 w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};