
import { motion } from "framer-motion";

export const GalleryGrid = ({ images = [], name = "Food", skeleton = false }) => {

  if (skeleton) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[1,2,3,4].map((i)=>(
          <div
            key={i}
            className="h-48 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-700"
          />
        ))}
      </div>
    );
  }

  return (
    <section>
      <div className="grid gap-4 md:grid-cols-2">
        {images.map((image,index)=>(
          <motion.img
            key={index}
            initial={{opacity:0,y:10}}
            animate={{opacity:1,y:0}}
            transition={{delay:index*0.08}}
            src={image}
            alt={`${name} ${index+1}`}
            className="h-56 w-full rounded-2xl object-cover"
          />
        ))}
      </div>
    </section>
  );
};