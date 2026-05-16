import React from 'react';
import { motion } from 'motion/react';

const VIDEO_URL = "https://wpjspoalrhvinvunnmyy.supabase.co/storage/v1/object/sign/video/Elements_go_up_202604181129.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNmE1YjRmZi01YTE3LTQzNzEtOGU1NS1lNWRhZDc0MjU0YzEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlby9FbGVtZW50c19nb191cF8yMDI2MDQxODExMjkubXA0IiwiaWF0IjoxNzc2NTI5Nzc2LCJleHAiOjE4MDgwNjU3NzZ9.mRu_0J7ksRofmAj2YYdQesAwglB42fJc5uGRj-x68LA";

export default function Hero() {
  return (
    <div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={VIDEO_URL} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl w-full px-8 sm:px-20 text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl sm:text-7xl md:text-8xl font-display font-bold text-white leading-tight italic drop-shadow-2xl"
          >
            Ser quién eres es tu mayor poder.
          </motion.h2>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 text-xl text-white/90 font-medium tracking-wide uppercase"
          >
            Descubre la belleza que te hace única con Angels
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="bg-terracotta text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-terracotta transition-all shadow-xl shadow-black/20 transform hover:scale-105 active:scale-95">
              Ver colección
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all transform hover:scale-105 active:scale-95">
              Novedades
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative element - Vertical line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-t from-white to-transparent opacity-50" />
    </div>
  );
}
