import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NUM_SHAPES = 6;
const NUM_CIRCLES = 8;

interface Shape {
  x: number;
  y: number;
  rotate: number;
  duration: number;
}

interface Circle {
  x: number;
  y: number;
  duration: number;
}

function getRandomShape(width: number, height: number): Shape {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    rotate: 0,
    duration: Math.random() * 20 + 20,
  };
}

function getRandomCircle(width: number, height: number): Circle {
  return {
    x: Math.random() * width,
    y: height + 50,
    duration: Math.random() * 15 + 10,
  };
}

export default function FloatingElements() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [circles, setCircles] = useState<Circle[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const updateDimensions = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      setShapes(
        Array.from({ length: NUM_SHAPES }, () => getRandomShape(width, height))
      );
      setCircles(
        Array.from({ length: NUM_CIRCLES }, () =>
          getRandomCircle(width, height)
        )
      );
    };

    // Inicializar con las dimensiones actuales
    updateDimensions();

    // Actualizar en caso de redimensionamiento
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // No renderizar nada en el servidor
  if (!isMounted) {
    return null;
  }

  return (
    <div className="floating-container">
      {/* Floating Shapes */}
      {shapes.map((pos, i) => (
        <motion.div
          key={i}
          className="floating-shape"
          initial={{ x: pos.x, y: pos.y, rotate: 0 }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            rotate: 360,
          }}
          transition={{
            duration: pos.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}

      {/* Floating Circles */}
      {circles.map((pos, i) => (
        <motion.div
          key={`circle-${i}`}
          className="floating-circle"
          initial={{ x: pos.x, y: pos.y }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: -50,
          }}
          transition={{
            duration: pos.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
