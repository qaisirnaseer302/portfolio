import { FiCode, FiDatabase, FiGitBranch, FiLayers, FiServer, FiSmartphone, FiTerminal } from 'react-icons/fi';
import { SiDocker, SiFlutter, SiGithub, SiJavascript, SiMongodb, SiReact } from 'react-icons/si';

const skills = [
  { name: 'React', icon: <SiReact />, className: 'skill-node-react skill-react' },
  { name: 'JavaScript', icon: <SiJavascript />, className: 'skill-node-javascript skill-javascript' },
  { name: 'MongoDB', icon: <SiMongodb />, className: 'skill-node-mongodb skill-mongodb' },
  { name: 'Docker', icon: <SiDocker />, className: 'skill-node-docker skill-docker' },
  { name: 'GitHub', icon: <SiGithub />, className: 'skill-node-github skill-github' },
  { name: 'Node.js', icon: <FiServer />, className: 'skill-node-node skill-nodejs' },
  { name: 'Flutter', icon: <SiFlutter />, className: 'skill-node-flutter skill-flutter' },
  { name: 'Databases', icon: <FiDatabase />, className: 'skill-node-database skill-database' },
  { name: 'Git', icon: <FiGitBranch />, className: 'skill-node-git skill-git' },
];

const Skills = () => (
  <section id="skills" className="section skills-section skill-network-section">
    <div className="container">
      <div className="skill-network-heading reveal">
        <span className="eyebrow">THE TOOLKIT</span>
        <h2>One skill set.<br />Every layer connected.</h2>
        <p>From the first interface to a reliable release, these are the tools I use to build complete products.</p>
      </div>

      <div className="skill-network reveal" aria-label="Technical skills network">
        <svg className="skill-network-lines skill-network-lines-desktop" viewBox="0 0 1080 610" aria-hidden="true">
          <path d="M540 305 C470 230 350 160 248 90" />
          <path d="M540 305 C540 230 540 145 540 90" />
          <path d="M540 305 C610 230 735 155 832 90" />
          <path d="M540 305 C650 305 820 305 952 304" />
          <path d="M540 305 C650 365 790 430 882 472" />
          <path d="M540 305 C620 395 660 475 712 540" />
          <path d="M540 305 C460 395 420 475 368 540" />
          <path d="M540 305 C430 365 290 430 198 472" />
          <path d="M540 305 C430 305 260 305 128 304" />
        </svg>

        <svg className="skill-network-lines skill-network-lines-mobile" viewBox="0 0 440 580" aria-hidden="true">
          <path d="M220 290 C175 220 130 150 73 59" />
          <path d="M220 290 C220 220 220 130 220 59" />
          <path d="M220 290 C265 220 310 150 367 59" />
          <path d="M220 290 C275 290 320 290 367 177" />
          <path d="M220 290 C265 350 320 410 367 295" />
          <path d="M220 290 C265 375 320 430 367 413" />
          <path d="M220 290 C175 375 120 430 73 413" />
          <path d="M220 290 C175 350 120 410 73 295" />
          <path d="M220 290 C165 290 120 290 73 177" />
        </svg>

        <div className="skill-hub" aria-label="Full stack development">
          <span className="skill-hub-icon"><FiCode /></span>
          <strong>Full<span>stack</span></strong>
          <small>idea to release</small>
        </div>

        {skills.map((skill) => (
          <div className={`skill-node ${skill.className}`} key={skill.name}>
            <span className="skill-node-icon" aria-hidden="true">{skill.icon}</span>
            <strong>{skill.name}</strong>
          </div>
        ))}
      </div>

      <div className="skill-network-caption reveal" aria-label="Skill areas">
        <span><FiLayers aria-hidden="true" /> Frontend</span>
        <span><FiTerminal aria-hidden="true" /> Backend</span>
        <span><FiDatabase aria-hidden="true" /> Data</span>
        <span><FiGitBranch aria-hidden="true" /> Delivery</span>
        <span><FiSmartphone aria-hidden="true" /> Mobile</span>
      </div>
    </div>
  </section>
);

export default Skills;
