import {
  FaBootstrap,
  FaCss3Alt,
  FaFigma,
  FaHtml5,
  FaLaravel,
  FaNodeJs,
  FaPython,
  FaReact,
  FaVuejs,
} from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiDocker,
  SiFastapi,
  SiHuggingface,
  SiJupyter,
  SiLangchain,
  SiMongodb,
  SiNumpy,
  SiOpenai,
  SiPandas,
  SiPhp,
  SiPytorch,
  SiRedis,
  SiScikitlearn,
  SiTensorflow,
} from "react-icons/si";
import Marquee from "../motion/Marquee";

const webStack = [
  { icon: FaFigma, title: "Figma" },
  { icon: FaHtml5, title: "HTML5" },
  { icon: FaCss3Alt, title: "CSS3" },
  { icon: RiTailwindCssFill, title: "Tailwind" },
  { icon: IoLogoJavascript, title: "JavaScript" },
  { icon: FaReact, title: "React" },
  { icon: FaVuejs, title: "Vue.js" },
  { icon: SiPhp, title: "PHP" },
  { icon: FaLaravel, title: "Laravel" },
  { icon: FaNodeJs, title: "Node.js" },
  { icon: FaBootstrap, title: "Bootstrap" },
  { icon: SiMongodb, title: "MongoDB" },
  { icon: BiLogoPostgresql, title: "PostgreSQL" },
];

const aiStack = [
  { icon: SiOpenai, title: "OpenAI" },
  { icon: SiLangchain, title: "LangChain" },
  { icon: SiHuggingface, title: "Hugging Face" },
  { icon: FaPython, title: "Python" },
  { icon: SiFastapi, title: "FastAPI" },
  { icon: SiPandas, title: "Pandas" },
  { icon: SiNumpy, title: "NumPy" },
  { icon: SiScikitlearn, title: "Scikit-learn" },
  { icon: SiPytorch, title: "PyTorch" },
  { icon: SiTensorflow, title: "TensorFlow" },
  { icon: SiJupyter, title: "Jupyter" },
  { icon: SiRedis, title: "Redis" },
  { icon: SiDocker, title: "Docker" },
];

const Chip = ({ icon: Icon, title }) => (
  <span className="group flex items-center gap-3 whitespace-nowrap rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-[#B8C1D1] transition-colors duration-300 hover:border-cyan-300/40 hover:text-white">
    <Icon className="text-2xl text-white/60 transition-colors duration-300 group-hover:text-cyan-300" />
    <span className="text-sm font-medium">{title}</span>
  </span>
);

export default function TechMarquee() {
  return (
    <div className="space-y-4">
      <Marquee duration={45} gap="1rem">
        {webStack.map((item) => (
          <Chip key={item.title} {...item} />
        ))}
      </Marquee>
      <Marquee duration={50} gap="1rem" reverse>
        {aiStack.map((item) => (
          <Chip key={item.title} {...item} />
        ))}
      </Marquee>
    </div>
  );
}
