import React from "react";

const Project = ({ name, description }) => {
  return (
    <React.Fragment>
      <h1 data-ns-test="project-name">{name}</h1>
      <h6 data-ns-test="project-description">{description}</h6>
    </React.Fragment>
  );
};

export default Project;
