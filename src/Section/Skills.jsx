import React from "react";
import Heading from "../Components/Heading";
import SkillCard from "../Components/SkillCard";
import { FaPython, FaJava, FaReact, FaGithub, FaCode, FaJs, FaDatabase } from "react-icons/fa";
import { FaChartSimple } from "react-icons/fa6";
import { SiPostgresql } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io";

const skills = [
  { logo: <FaDatabase />, title: "SQL Server", disc: "Databases", color: "#CC2927" },
  { logo: <SiPostgresql />, title: "PostgreSQL", disc: "Databases", color: "#336791" },
  { logo: <FaChartSimple />, title: "Power BI", disc: "Business Intelligence", color: "#F2C811" },
  { logo: <FaChartSimple />, title: "DAX", disc: "Data Modeling & Analytics", color: "#F2C811" },
  { logo: <FaChartSimple />, title: "Power Query", disc: "Data Transformation", color: "#F2C811" },
  { logo: <FaPython />, title: "Python", disc: "Data Analysis", color: "#3776AB" },
  { logo: <FaDatabase />, title: "ETL", disc: "Data Integration", color: "#4479A1" },
  { logo: <FaDatabase />, title: "Data Migration", disc: "Data Engineering", color: "#336791" },
  { logo: <FaChartSimple />, title: "Data Analysis", disc: "Analytics & Insights", color: "#0c7ee2" },
  { logo: <FaChartSimple />, title: "Data Modeling", disc: "Analytics & BI", color: "#0c7ee2" },
  { logo: <FaDatabase />, title: "MySQL", disc: "Databases", color: "#4479A1" },
  { logo: <FaCode />, title: "C#", disc: "Software Development", color: "#68217A" },
  { logo: <FaGithub />, title: "Git & GitHub", disc: "Version Control", color: "#E6EDF3" },
  { logo: <FaChartSimple />, title: "Excel", disc: "Data Analysis", color: "#217346" },
];

const Skills = React.forwardRef(function Skills(props, ref) {
  return (
    <section ref={ref} data-name="Skills" className="scroll-mt-28">
      <div className="mb-8">
        <Heading FWord="TECHNICAL" LWord="SKILLS" />
      </div>
      <div className="grid lg:grid-cols-2 gap-3 stagger-reveal">
        {skills.map((skill, i) => (
          <SkillCard key={i} {...skill} />
        ))}
      </div>
    </section>
  );
});

export default Skills;
