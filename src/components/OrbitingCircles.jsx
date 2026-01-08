import React from "react";
import { twMerge } from "tailwind-merge";

export function OrbitingCircles({
  className,
  children,
  reverse,
  duration = 20,
  radius = 160,
  path = true,
  iconSize = 30,
  speed = 1,
  ...props
}) {
  const calculatedDuration = duration / speed;

  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            className=" stroke-1 dark:stroke-white/10"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}

      {React.Children.map(children, (child, index) => {
        const angle = (360 / React.Children.count(children)) * index;

        return (
          <div
            style={{
              "--duration": `${calculatedDuration}s`,
              "--radius": `${radius}vw`,
              "--angle": angle,
              "--icon-size": `${iconSize}vw`,
            }}
            className={twMerge(
              `animate-orbit absolute flex size-[var(--icon-size)] items-center justify-center`,
              reverse && "animation-direction-reverse",
              className
            )}
            {...props}
          >
            {child}
          </div>
        );
      })}
    </>
  );
}
