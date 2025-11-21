import { useTransform, motion } from "framer-motion";
import React from "react";

interface TimelineItemProps {
  title: string;
  content: React.ReactNode;
  index: number;
  dataLength: number;
  scrollYProgress: any;
}

export const TimelineItem = ({ title, content, index, dataLength, scrollYProgress }: TimelineItemProps) => {
  const opacity = useTransform(
    scrollYProgress,
    [index / dataLength, (index + 1) / dataLength],
    [0.3, 1]
  );

  const scale = useTransform(
    scrollYProgress,
    [index / dataLength, (index + 1) / dataLength],
    [0.8, 1]
  );

  return (
    <div className="flex justify-start pt-10 md:pt-40 md:gap-10">
      <div className="sticky flex flex-col md:flex-row z-40 items-start top-40 self-start max-w-xs lg:max-w-sm md:w-full">
        <motion.div
          className="h-10 absolute -left-[20px] md:-left-[20px] w-10 rounded-full bg-white flex items-center justify-center"
          style={{ opacity }}
        >
          <motion.div
            className="h-5 w-5 rounded-full bg-accent-500 border-2 border-accent-600"
            style={{ scale }}
          />
        </motion.div>
        <h3 className="hidden md:block text-lg md:pl-20 md:text-2xl font-light text-neutral-500">
          {title}
        </h3>
      </div>

      <div className="relative pl-12 pr-4 md:pl-4 w-full">
        <h3 className="md:hidden block text-lg mb-4 text-left font-light text-neutral-500">
          {title}
        </h3>
        {content}
      </div>
    </div>
  );
};