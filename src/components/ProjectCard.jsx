import React from 'react';
import MyChartComponent from './MyChartComponent';

const ProjectCard = ({ project }) => {
return (
    <div className="project-card">
    <h3>{project.name}</h3>
    <p>Tasks: {project.tasks}</p>
    <div className="chart-container">
        <MyChartComponent data={project.chartData} />
    </div>
    </div>
);
};

export default ProjectCard;
