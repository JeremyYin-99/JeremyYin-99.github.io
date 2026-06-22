import React from "react";
import '../../styles/_styles_old.css'; // Import stylesheet

const AboutSection: React.FC = () => {
  return (
    <>
      <h2>About Me</h2>
      <p className="About-Me-Content">
        <strong>
          Hi there! I'm passionate about bringing machine learning into the world of infrastructure engineering to tackle the challenges that matter most.
        </strong>
      </p>
      <p className="About-Me-Content">
        Every day, I see how our roads, bridges, transit systems, and urban infrastructure struggle to keep up with growing demands and aging realities. Traffic congestion, structural deterioration, resource constraints, planning inefficiencies—these aren't just technical problems, they're challenges that directly impact how people live and work. That's what initially sparked my fascination with finding better solutions.
      </p>
      <p className="About-Me-Content">
        What really excites me is the untapped potential of machine learning to address these limitations in ways we've never been able to before. Whether it's predicting infrastructure failures before they happen, optimizing traffic flow in real-time, or revolutionizing how we plan and manage transportation networks, I'm passionate about exploring how AI can transform these age-old challenges.
      </p>
      <p className="About-Me-Content">
        I hold both a Master's and Bachelor's degree in Civil and Environmental Engineering, which gave me a deep appreciation for the complexities of our built environment. But it's the intersection of this engineering foundation with cutting-edge machine learning methods that truly energizes me. My days are split between developing computational models, designing creative solutions, and building software tools that push the boundaries of what's possible.
      </p>
      <p className="About-Me-Content">
        I genuinely enjoy connecting with other curious minds who share this vision of smarter, more resilient infrastructure. Whether you're a fellow researcher, a practicing engineer, or someone with fresh ideas about AI applications in transportation and infrastructure, I'd be thrilled to chat. Don't hesitate to reach out—I'm always up for a good conversation about the future of our field!
      </p>
    </>
  );
};
export default AboutSection;
