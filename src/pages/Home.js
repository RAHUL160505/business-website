function Home() {
  return (
    
    <div className="page fade-in">
      <h1>Welcome to Our Business</h1>
      <p className="subtitle">
        We build modern, responsive and interactive websites.
      </p>

      <div className="card-container">
        <div className="card hover-rise">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="design"
          />
          <h3>Modern Design</h3>
          <p>Clean, professional and user-friendly UI design.</p>
        </div>

        <div className="card hover-rise">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="performance"
          />
          <h3>Fast Performance</h3>
          <p>Optimized code for speed and SEO.</p>
        </div>

        <div className="card hover-rise">
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475"
            alt="responsive"
          />
          <h3>Responsive</h3>
          <p>Perfect on mobile, tablet and desktop.</p>
        </div>
        
      </div>
    </div>
    
  );
}

export default Home;

