function Portfolio() {
  return (
    <div className="page fade-in">
      <h1>Our Portfolio</h1>
      <p className="subtitle">
        Some of our recent and high-quality projects.
      </p>

      <div className="card-container">
        <div className="card hover-rise">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="business website"
          />
          <h3>Business Website</h3>
          <p>
            A modern responsive website designed for business growth.
          </p>
        </div>

        <div className="card hover-rise">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="ecommerce app"
          />
          <h3>E-commerce Application</h3>
          <p>
            Online shopping platform with product listing and cart.
          </p>
        </div>

        <div className="card hover-rise">
          <img
            src="https://images.unsplash.com/photo-1509395176047-4a66953fd231"
            alt="portfolio website"
          />
          <h3>Portfolio Website</h3>
          <p>
            Personal portfolio website showcasing skills and projects.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
