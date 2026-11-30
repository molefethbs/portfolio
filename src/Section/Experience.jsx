import React from "react";
import Heading from "../Components/Heading";
import ExperienceCard from "../Components/ExperienceCard";

const Experience = React.forwardRef(function Experience(props, ref) {
  return (
    <section ref={ref} data-name="Experience" className="scroll-mt-28">
      <div>
        <Heading FWord="RELEVANT" LWord="EXPERIENCE" />
      </div>
      <div className="mt-10 stagger-reveal">
                <ExperienceCard
          heading="SQL Developer"
          para="Currently working as a SQL Developer at QI Solutions, contributing to database development, data analysis and business intelligence solutions.
          Develop and optimize SQL queries, database objects and data solutions to support business operations, reporting and analytical requirements.
          Perform data migration from legacy systems to modern database platforms, ensuring data integrity, accuracy and continuity with zero downtime.
          Analyse complex datasets using SQL and Python to support data validation, identify trends, investigate discrepancies and generate meaningful insights.
          Develop interactive Power BI dashboards and reports, transforming business data into actionable insights to support stakeholder decision-making."
          date="February 2022 – Present"
          active
        />
        <ExperienceCard
          heading="Software Developer Intern"
          para="Worked as an Intern at Digititan, contributed to the development of websites using PHP, HTML, CSS, SQL. Assisted in maintaining and troubleshooting company's systems."
          date="February 2021 – January 2022"
        />
      </div>
    </section>
  );
});

export default Experience;
