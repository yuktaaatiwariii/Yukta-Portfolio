import { OrbitingCircles } from "./OrbitingCircles"


export function FrameWorks() {
 
  const skills = [
    "css3",
    "git",
    "github",
    "html5",
    "javascript",
    "microsoft",
    "react",
    "threejs",
    "visualstudiocode",
    "tailcss",
    "vitejs",
    "wordpress",
  ];
 
   return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <OrbitingCircles iconSize={2} radius={6} >
        {skills.map((skill, index) => (
          <Icon key={index} name={skill} />
        ))}
      </OrbitingCircles>

      <OrbitingCircles iconSize={3} radius={10} reverse speed={1}>
        {skills.slice().reverse().map((skill, index) => (
          <Icon key={index} name={skill} />
        ))}
      </OrbitingCircles>
    </div>
  );
}

const Icon = ({ name }) => {
  const src = new URL(`../assets/${name}.svg`, import.meta.url).href;
  return <img src={src} className="duration-200 rounded-sm object-contain hover:scale-110" />;
};



