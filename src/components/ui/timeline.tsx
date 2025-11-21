import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { TimelineItem } from "./TimelineItem";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-white font-sans md:px-10"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto pt-8 pb-2 px-4 md:px-8 lg:px-10">
        <h2 className="text-4xl font-light text-center text-gray-900 mb-6">{data[0]?.sectionTitle}</h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-8">
          {data[0]?.sectionDescription}
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <TimelineItem
            key={index}
            title={item.title}
            content={item.content}
            index={index}
            dataLength={data.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute left-[20px] md:left-0 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-blue-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
        <div className="absolute right-0 top-0 w-1 h-full">
          <div className="sticky top-40 flex flex-col space-y-2">
            <div className="w-1 h-12 bg-primary-500 rounded-full" />
            <div className="w-1 h-12 bg-accent-500 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};