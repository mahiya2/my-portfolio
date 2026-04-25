import React, { useState } from 'react';
import './App.css';
import img from "./images/portfolio.jpeg";

function App() {

  // State to track which menu is clicked
  const [active, setActive] = useState("landing");

  return (
    <div>

      {/* 🔴 YOUR EXISTING UI (UNCHANGED) */}
      <div className="menu">
        <h1>WELCOME TO MY PORTFOLIO</h1>

        <h2 onClick={() => setActive("home")}>Home</h2>
        <h2 onClick={() => setActive("about")}>About Me</h2>
        <h2 onClick={() => setActive("projects")}>Projects</h2>
        <h2 onClick={() => setActive("skills")}>Skills</h2>
        <h2 onClick={() => setActive("contact")}>Contact</h2>
      </div>
      {/* 🔵 CONTENT SECTION (NEW - BELOW YOUR MENU) */}
      <div className="content">
      {active==="landing" && (
        <div className="landing-page">
        <img src='https://res.cloudinary.com/dvywyktql/image/upload/q_auto/f_auto/v1777103173/portfolio.png_d73agi.jpg'></img>
        </div>
      )}
        {active === "home" && (
          <div>
            <h2 className="home-title"> Welcome To My Home Page</h2>
            <div className="home-box">
            <p><b>Hi, I’m M. Fazeela Muskan, a final-year CSE (Data Science) student.
I’m currently learning Java Full Stack Development and actively building projects, including this portfolio, to strengthen my practical skills and solve real-world problems.
I aspire to begin my career as a Software Developer and gradually grow into a Data Scientist.</b></p>
          </div></div>
        )}

        {active === "about" && (
          <div>
            <h2 className="home-title">About Me</h2>
            <div className="about-box">
            <p><b>I am M. Fazeela Muskan, a final-year Computer Science Engineering (Data Science) student at Mother Theresa Institute of Engineering and Technology.
I am currently focused on learning Java Full Stack Development to build practical solutions for real-world problems. I am highly interested in both Frontend and Backend Development, and I enjoy exploring how applications are built end-to-end.
My immediate goal is to secure a good opportunity through campus placements and begin my career as a Software Developer.
In the long term, I aspire to become a Data Analyst and eventually a Data Scientist, as I have a strong interest in working with data and deriving meaningful insights.</b></p>
         </div> </div>
        )}

        {active === "projects" && (
          <div>
            <h2 className="home-title">Projects</h2>
            <div className="projects-box">
            <h3><b>** AI Expense Tracker --  Developed a full-stack expense management application to track and analyze daily spending.</b></h3><br/>
<ul>
<li>Built the frontend using React.js and designed interactive UI components</li><br/>
<li>Developed backend APIs using Node.js and Express.js</li><br/>
<li>Integrated MongoDB for efficient data storage and management</li><br/>
<li>Implemented CRUD operations for managing expenses</li><br/>
<li>Integrated AI functionality using OpenAI to provide smart insights on user spending</li></ul><br/>
<h3><b> ** Movie Search Application --  Created a web application to search and display movie details using external APIs.</b></h3><br/>
<ul>
  <li>Built using HTML, CSS, and JavaScript</li><br/>
<li>Integrated a movie API to fetch real-time data</li><br/>
<li>Implemented dynamic UI updates based on user search input.</li></ul><br/>
<h3><b> ** To-Do List Application -- Developed a task management application to organize daily activities.</b></h3><br/>
<ul>
<li>Built using HTML, CSS, and JavaScript</li><br/>
<li>Features include add, delete, and mark tasks as completed</li><br/>
<li>Implemented task filtering (All / Completed / Pending)</li><br/>
<li>Used Local Storage to persist tasks even after page reload</li></ul><br/>
<h3><b> ** Calculator -- Designed a basic calculator for performing arithmetic operations.</b></h3><br/>
<ul>
<li>Built using HTML, CSS, and JavaScript</li><br/>
<li>Implemented core operations like addition, subtraction, multiplication, and division</li><br/>
<li>Focused on clean UI and responsive design</li></ul>
         </div> </div>
        )}

        {active === "skills" && (
          <div>
            <h2 className="home-title">Skills</h2>
            <div className="skills-box">
            <h3><b>**Technical Skills</b></h3>
<ul>       
<li >Proficient in Java with basic knowledge of Data Structures and Algorithms</li><br/>
<li>Familiar with Python and JavaScript (Basics)</li><br/>
<li>Skilled in HTML and CSS for building responsive web interfaces</li></ul>
<h3><b>** Soft Skills</b></h3>
<ul>
  <li>Strong Communication Skills</li><br/>
  <li>Problem-Solving Mindset</li><br/>
  <li>Willingness to Learn and Adapt</li>
  </ul>
        </div>  </div>
        )}

        {active === "contact" && (
          <div>
            <h2 className="home-title">Contact</h2>
            <div className="Contact-box">
            <h3><b>** Get in Touch -- I’m always open to new opportunities, collaborations, and learning experiences. Feel free to reach out to me through any of the following platforms:</b></h3>
<ul>
<li>Email :<a href="mailto:fazeelamuskan@gmail.com">fazeelamuskan@gmail.com</a></li><br/>
<li>LinkedIn :<a href="https://www.linkedin.com/in/fazeela-muskan-a8146134b/"target="_blank" rel="noopener noreferrer">View Profile</a></li><br/>
<li>GitHub :<a href=" https://github.com/mahiya2" target="_blank" rel="noopener noreferrer">View </a></li></ul>
         </div> </div>
        )}

      </div>

    </div>
  );
}

export default App;