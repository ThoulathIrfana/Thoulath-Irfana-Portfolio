import "../styles/Footer.css";
import { FaGithub, FaLinkedin, FaLaptopCode } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">

      <h3>THOULATH IRFANA M</h3>

      <p>
        Data Analyst • Data Science Enthusiast • Software Developer
      </p>

      <nav aria-label="Footer navigation" className="mb-5 flex flex-wrap justify-center gap-5 text-sm">
        <a href="#about" className="text-[#b8b2d0] hover:text-[#bca1ff]">About</a>
        <a href="#projects" className="text-[#b8b2d0] hover:text-[#bca1ff]">Projects</a>
        <a href="#hackathon" className="text-[#b8b2d0] hover:text-[#bca1ff]">Hackathon</a>
        <a href="#experience" className="text-[#b8b2d0] hover:text-[#bca1ff]">Experience</a>
        <a href="#contact" className="text-[#b8b2d0] hover:text-[#bca1ff]">Contact</a>
      </nav>
      <span>© {year} Thoulath Irfana M</span>
      <div className="mt-5 flex justify-center gap-3">
        <a href="https://github.com/ThoulathIrfana" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/thoulath-irfana-m-5a3966327" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><FaLinkedin /></a>
        <a href="https://leetcode.com/u/THOULATH_IRFANA_M/" target="_blank" rel="noreferrer" aria-label="LeetCode" className="social-link"><FaLaptopCode /></a>
      </div>

    </footer>
  );
}

export default Footer;