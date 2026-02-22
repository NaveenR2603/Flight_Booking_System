import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const documents = [
  {
    title: "Passport",
    desc: "Valid international passport required",
    image: "/docs/Passport.webp",
  },
  {
    title: "Visa Approval",
    desc: "Country entry visa document",
    image: "/docs/Visa.jpg",
  },
  {
    title: "Government ID",
    desc: "Aadhaar / National ID verification",
    image: "/docs/Id.jpg",
  },
  {
    title: "Vaccination Certificate",
    desc: "Health clearance certificate",
    image: "/docs/health.webp",
  },
];

const DocumentCarousel = () => {

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === documents.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
          <h2 className="text-3xl font-bold text-[#8b1c4a] mb-6">
            Required Travel Documents
          </h2>
          <div className="space-y-4">

            {documents.map((doc, index) => (

              <div
                key={index}
                className={`flex items-start gap-4 p-4 rounded-xl cursor-pointer transition
                  ${
                    index === activeIndex
                      ? "bg-[#8b1c4a]/10 border-l-4 border-[#8b1c4a]"
                      : "hover:bg-gray-50"
                  }
                `}
                onClick={() => setActiveIndex(index)}
              >

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold
                    ${
                      index === activeIndex
                        ? "bg-[#8b1c4a] text-white"
                        : "bg-gray-300 text-gray-600"
                    }
                  `}
                >
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-semibold">
                    {doc.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {doc.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
        <div className="relative h-105 flex items-center justify-center">
          {documents.map((doc, index) => {
            const position =
              (index - activeIndex + documents.length) %
              documents.length;
            return (
              <motion.img
                key={index}
                src={doc.image}
                alt={doc.title}
                onClick={handleNext}
                initial={false}
                animate={{
                  scale: 1 - position * 0.05,
                  y: position * 18,
                  opacity: position === 0 ? 1 : 0.6,
                  zIndex: documents.length - position,
                }}
                transition={{ duration: 0.4 }}
                className="
                  absolute
                  w-75
                  h-95
                  object-cover
                  rounded-2xl
                  shadow-xl
                  cursor-pointer
                "
              />
            );
          })}

        </div>

      </div>

    </div>
  );
};

export default DocumentCarousel;
