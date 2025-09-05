import { motion } from "framer-motion";

const VideoPresentation = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-200 to-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-gray-500 text-sm mb-2 uppercase tracking-wide"
          >
            Video
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 mb-4"
          >
            Presentation
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="w-20 h-1 bg-[#2d5cc6] mx-auto rounded origin-left"
          />
        </div>

        {/* Video */}
        <div className="relative w-full">
          <div className="relative w-full h-0 pb-[56.25%] rounded-xl overflow-hidden shadow-2xl">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/4y7-oSsvZbM"
              title="Welcome to Fortivia Capital"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mt-6 text-center px-2"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
              Welcome to <span className="text-[#2d5cc6]">Fortivia Capital</span>
            </h3>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
              Learn more about our investment opportunities and discover how we can help 
              you grow and manage your wealth with confidence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoPresentation;
