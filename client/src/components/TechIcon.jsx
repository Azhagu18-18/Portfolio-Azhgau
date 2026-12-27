import React from 'react';
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPhp,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiWordpress,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const ICON_MAP = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  php: SiPhp,
  restapi: SiOpenapiinitiative,
  jwt: SiJsonwebtokens,
  wordpress: SiWordpress,
  mongodb: SiMongodb,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vscode: VscVscode,
};

export default function TechIcon({ iconKey, className = '', style }) {
  const Icon = ICON_MAP[iconKey];
  if (!Icon) return null;
  return <Icon className={className} style={style} aria-hidden="true" />;
}
