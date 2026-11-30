import {
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
} from "react-icons/fa";
import { FaChartSimple } from "react-icons/fa6";
import { RiNextjsLine, RiFunctions } from "react-icons/ri";
import {
  SiFirebase,
  SiTypescript,
  SiJavascript,
  SiRedux,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";
import React from "react";

export const projects = [
  {
    id: 1,
    link: "",
    pic: "Zomato-Dashboard.png",
    heading: "Zomato BI Project",
    discr: "Interactive Power BI dashboard analysing restaurant ratings, pricing, cuisines, locations, and service adoption.",
    tags: [
      { name: "MSSQL", icon: <FaDatabase color="#47A248" /> },
      { name: "DAX", icon: <RiFunctions color="#FFFFFF" /> },
      { name: "POWER BI", icon: <FaChartSimple color="#06B6D4" /> },
    ],
  }
];
