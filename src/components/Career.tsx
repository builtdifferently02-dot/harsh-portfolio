import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Professional <span>&</span>
          <br /> Journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Designer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Designing and building modern, responsive websites for businesses
              and personal brands. Focused on delivering clean user experiences
              that generate leads and establish a strong online presence.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>UI/UX Exploration</h4>
                <h5>Independent Learning</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Deep-diving into modern design principles, user psychology, and
              interface design best practices. Applying learned skills to create
              intuitive digital experiences that users genuinely enjoy
              interacting with.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Automation & AI Solutions</h4>
                <h5>Consulting</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Exploring workflow automation, AI chatbot integrations, CRM
              solutions, and business productivity systems. Helping clients save
              time and improve operational efficiency through smart digital
              automation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
