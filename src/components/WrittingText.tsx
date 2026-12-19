import React, { useState, useEffect, useRef } from "react";

type WrittingTextProps = {
  text: string;
  className?: string;
};

const WrittingText: React.FC<WrittingTextProps> = ({ text, className = "" }) => {
  const [part, setTextPart] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? text
      : ""
  );
  const [typing, setTyping] = useState(part.length < text.length);
  const indexRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finishTyping = () => {
      setTextPart(text);
      setTyping(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    if (motionPreference.matches) {
      finishTyping();
      return;
    }
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) finishTyping();
    };
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    setTextPart("");
    setTyping(true);
    indexRef.current = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      indexRef.current++;
      setTextPart(text.slice(0, indexRef.current));
      if (indexRef.current === text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setTyping(false);
      }
    }, 60);
    return () => {
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {part}
        {typing && <span className="terminal-cursor is-typing" />}
      </span>
    </span>
  );
};

export default WrittingText;
