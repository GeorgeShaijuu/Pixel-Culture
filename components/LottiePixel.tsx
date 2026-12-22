"use client";
import Lottie from "lottie-react";
import { motion } from "framer-motion";

/* Embedded Lottie animation: three pixel squares bouncing + rotating.
   No external fetch — animation data lives in the bundle. */
const pixel = (x: number, color: number[], delay: number) => ({
  ddd: 0, ind: delay + 1, ty: 4, nm: `pixel-${delay}`, sr: 1,
  ks: {
    o: { a: 0, k: 100 },
    r: { a: 1, k: [
      { i: { x: [0.7], y: [1] }, o: { x: [0.3], y: [0] }, t: delay * 10, s: [0] },
      { i: { x: [0.7], y: [1] }, o: { x: [0.3], y: [0] }, t: delay * 10 + 30, s: [90] },
      { t: 90, s: [90] },
    ]},
    p: { a: 1, k: [
      { i: { x: 0.7, y: 1 }, o: { x: 0.3, y: 0 }, t: delay * 10, s: [x, 150, 0] },
      { i: { x: 0.7, y: 1 }, o: { x: 0.3, y: 0 }, t: delay * 10 + 15, s: [x, 70, 0] },
      { i: { x: 0.7, y: 1 }, o: { x: 0.3, y: 0 }, t: delay * 10 + 30, s: [x, 150, 0] },
      { t: 90, s: [x, 150, 0] },
    ]},
    a: { a: 0, k: [0, 0, 0] },
    s: { a: 0, k: [100, 100, 100] },
  },
  ao: 0,
  shapes: [{
    ty: "gr", nm: "square",
    it: [
      { ty: "rc", d: 1, s: { a: 0, k: [44, 44] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 8 } },
      { ty: "fl", c: { a: 0, k: color }, o: { a: 0, k: 100 } },
      { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
    ],
  }],
  ip: 0, op: 90, st: 0, bm: 0,
});

const animationData = {
  v: "5.7.4", fr: 30, ip: 0, op: 90, w: 240, h: 200, nm: "pixel-culture-bounce",
  ddd: 0, assets: [],
  layers: [
    pixel(45, [1, 0.83, 0, 1], 0),       // yellow
    pixel(120, [0, 0.47, 1, 1], 1),      // blue
    pixel(195, [1, 0.3, 0, 1], 2),       // orange
  ],
};

export default function LottiePixel() {
  return (
    <motion.div
      className="lottie-wrap"
      initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ delay: 0.7, type: "spring", stiffness: 120, damping: 14 }}
      aria-hidden="true"
    >
      <Lottie animationData={animationData} loop autoplay />
    </motion.div>
  );
}
