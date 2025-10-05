import React from "react";

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      {/* Project 1 */}
      <div className="project-card">
        <h3>Measure Energy Consumption</h3>
        <ul>
          <li>Designed algorithms to calculate real-time power usage for 10+ devices, helping identify up to 20% energy savings.</li>
          <li>Built a dashboard that visualized 100+ data points daily, enabling trend analysis for energy optimization.</li>
          <li>Collaborated with a 4-member team, integrating Python & MySQL to store and analyze 500+ energy records weekly.</li>
        </ul>
      </div>

      {/* Project 2 */}
      <div className="project-card">
        <h3>Tri_GlamAR</h3>
        <ul>
          <li>Built a responsive website with secure authentication.</li>
<li>Features online reservations, real-time order processing, and admin management.</li>
<li>Optimized delivery, inventory, and personalized product recommendations.</li>
<li>Ensured reliability with unit testing, boosting customer satisfaction.</li>
<li>Tools & Technologies Used:<br/>
Languages: PHP, Python, HTML5, CSS3, JavaScript<br/>
Database: MySQL<br/>
IDE/Development Tools: Visual Studio Code<br/>
AR Integration: Web AR (8thWall, Webpack)<br/>
3D Modeling Support: Three.js, GLTF/GLB models<br/>
Version Control: Git & GitHub</li>
        </ul>
      </div>
    </section>
  );
}

export default Projects;

