"use client";
import { useRef, useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";

interface AccordionProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const Accordion = ({ question, answer, isOpen, onToggle }: AccordionProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (!contentRef.current) return;

    // Use ResizeObserver to avoid forced reflows
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setHeight(entry.target.scrollHeight);
      }
    });

    resizeObserver.observe(contentRef.current);

    // Initial height measurement batched with RAF
    requestAnimationFrame(() => {
      if (contentRef.current) {
        setHeight(contentRef.current.scrollHeight);
      }
    });

    return () => resizeObserver.disconnect();
  }, [answer]);

  return (
    <div className="bg-lighter p-5 rounded-lg">
      <div
        className="flex justify-between gap-x-4 cursor-pointer items-center"
        onClick={onToggle}
      >
        <h3 className="text-xl mb-0!">{question}</h3>

        <div
          className={`size-10 rounded-full transform-none origin-center shrink-0 flex items-center justify-center transition-transform duration-500 ${isOpen ? "bg-dark rotate-45 text-text-light" : "rotate-0"}`}
        >
          <FaPlus className={`w-4 h-4  transition-transform duration-500 `} />
        </div>
      </div>

      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? `${height}px` : "0px",
          marginTop: isOpen ? "16px" : "0px",
        }}
        className="overflow-hidden transition-all duration-500 ease-in-out"
      >
        <div className="text-lg text-text-dark/70">{answer}</div>
      </div>
    </div>
  );
};

export default Accordion;
