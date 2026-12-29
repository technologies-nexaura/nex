"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

const StarField = dynamic(() => import("@/components/star-field"), { ssr: false });

export function HeroArt() {
  const reduced = useReducedMotion();
  return <div className="hero-art" aria-hidden="true">
    <StarField />
    <div className="art-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
    <div className="orbit-node node-one" /><div className="orbit-node node-two" /><div className="orbit-node node-three" />
    <motion.div className="core" animate={reduced ? undefined : { scale: [1, 1.04, 1] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><span className="core-inner">N</span></motion.div>
    <span className="art-cross cross-one">✳</span><span className="art-cross cross-two">+</span>
    <span className="art-caption art-caption-one">AI / INTELLIGENCE</span><span className="art-caption art-caption-two">CLOUD / INFRASTRUCTURE</span><span className="art-caption art-caption-three">DEV / ENGINEERING</span>
  </div>;
}
