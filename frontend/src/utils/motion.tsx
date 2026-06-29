import React, { useEffect, useRef, useState, ReactNode, CSSProperties } from 'react';

interface MotionProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  initial?: CSSProperties & { opacity?: number; x?: number; y?: number; scale?: number };
  animate?: CSSProperties & { opacity?: number; x?: number; y?: number; scale?: number };
  exit?: CSSProperties & { opacity?: number; x?: number; y?: number; scale?: number };
  transition?: { duration?: number; delay?: number; ease?: string };
  whileHover?: CSSProperties & { y?: number; scale?: number };
  whileTap?: CSSProperties & { scale?: number };
  viewport?: { once?: boolean };
  whileInView?: CSSProperties & { opacity?: number; y?: number; scale?: number };
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

function toStyle(props: Record<string, unknown>): CSSProperties {
  const style: CSSProperties = {};
  if (props.opacity !== undefined) style.opacity = props.opacity as number;
  if (props.x !== undefined) {
    const existing = (style.transform || '') as string;
    style.transform = `${existing} translateX(${props.x}px)`.trim();
  }
  if (props.y !== undefined) {
    const existing = (style.transform || '') as string;
    style.transform = `${existing} translateY(${props.y}px)`.trim();
  }
  if (props.scale !== undefined) {
    const existing = (style.transform || '') as string;
    style.transform = `${existing} scale(${props.scale})`.trim();
  }
  return style;
}

export function motion_div({
  children, className, style, initial, animate, transition, whileHover, whileTap, viewport, whileInView, onClick
}: MotionProps) {
  const [applied, setApplied] = useState(false);
  const [inViewApplied, setInViewApplied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setApplied(true), (transition?.delay || 0) * 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!whileInView) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInViewApplied(true); if (viewport?.once) observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const initialStyle = initial ? toStyle(initial as Record<string, unknown>) : {};
  const animateStyle = animate ? toStyle(animate as Record<string, unknown>) : {};
  const inViewStyle = whileInView ? toStyle(whileInView as Record<string, unknown>) : {};

  const currentStyle: CSSProperties = {
    transition: `all ${transition?.duration || 0.3}s ease ${transition?.delay || 0}s`,
    ...(applied ? animateStyle : initialStyle),
    ...(inViewApplied ? inViewStyle : (whileInView ? toStyle({ opacity: 0, y: 20 } as Record<string, unknown>) : {})),
    ...style,
  };

  return (
    <div ref={ref} className={className} style={currentStyle} onClick={onClick}>
      {children}
    </div>
  );
}

// Simple wrapper components that just apply transition styles
export const Motion = {
  div: ({ children, className, style, initial, animate, transition, whileHover, whileTap, viewport, whileInView, onClick }: MotionProps) => {
    const [applied, setApplied] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [inView, setInView] = useState(!whileInView);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const t = setTimeout(() => setApplied(true), (transition?.delay || 0) * 1000 + 10);
      return () => clearTimeout(t);
    }, []);

    useEffect(() => {
      if (!whileInView) return;
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { setInView(true); if (viewport?.once !== false) observer.disconnect(); } },
        { threshold: 0.1 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);

    let currentStyle: CSSProperties = {
      transition: `all ${transition?.duration || 0.4}s cubic-bezier(0.4,0,0.2,1) ${transition?.delay || 0}s`,
    };

    if (whileInView) {
      const fromStyle = toStyle({ opacity: 0, ...(initial || { y: 20 }) } as Record<string, unknown>);
      const toStyleVal = toStyle(whileInView as Record<string, unknown>);
      Object.assign(currentStyle, inView ? toStyleVal : fromStyle);
    } else if (initial && animate) {
      Object.assign(currentStyle, applied ? toStyle(animate as Record<string, unknown>) : toStyle(initial as Record<string, unknown>));
    }

    if (hovered && whileHover) {
      Object.assign(currentStyle, toStyle(whileHover as Record<string, unknown>));
    }

    Object.assign(currentStyle, style || {});

    return (
      <div
        ref={ref}
        className={className}
        style={currentStyle}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {children}
      </div>
    );
  },

  button: ({ children, className, style, initial, animate, transition, whileHover, whileTap, onClick }: MotionProps & { type?: string }) => {
    const [applied, setApplied] = useState(false);
    const [hovered, setHovered] = useState(false);
    const ref = useRef<HTMLButtonElement>(null);

    useEffect(() => {
      const t = setTimeout(() => setApplied(true), (transition?.delay || 0) * 1000 + 10);
      return () => clearTimeout(t);
    }, []);

    let currentStyle: CSSProperties = {
      transition: `all ${transition?.duration || 0.3}s ease`,
      cursor: 'pointer',
    };

    if (initial && animate) {
      Object.assign(currentStyle, applied ? toStyle(animate as Record<string, unknown>) : toStyle(initial as Record<string, unknown>));
    }
    if (hovered && whileHover) {
      Object.assign(currentStyle, toStyle(whileHover as Record<string, unknown>));
    }
    Object.assign(currentStyle, style || {});

    return (
      <button ref={ref} className={className} style={currentStyle} onClick={onClick}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {children}
      </button>
    );
  },

  span: ({ children, className, style }: MotionProps) => (
    <span className={className} style={style}>{children}</span>
  ),
};

export function AnimatePresence({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
