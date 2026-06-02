const About = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 text-center mb-5">
          <h1 className="display-5 fw-bold">About ModernHome</h1>
          <p className="text-muted fs-5">
            Crafting spaces that feel like home
          </p>
        </div>
      </div>
      <div className="row mb-5">
        <div className="col-lg-6 mb-4">
          <h3 className="fw-bold">Our Story</h3>
          <p className="text-muted">
            Founded in 2024, ModernHome began with a simple belief: great
            furniture transforms a house into a home. What started as a small
            workshop has grown into a curated destination for design lovers
            across the country.
          </p>
          <p className="text-muted">
            Every piece in our collection is selected for its craftsmanship,
            materials, and timeless appeal. We work directly with artisans who
            share our passion for quality and sustainability.
          </p>
        </div>
        <div className="col-lg-6 mb-4">
          <h3 className="fw-bold">Our Mission</h3>
          <p className="text-muted">
            We believe your home should tell your story. Our mission is to
            offer furniture that combines thoughtful design with lasting
            durability, at prices that feel fair.
          </p>
          <p className="text-muted">
            From sustainable sourcing to plastic-free packaging, we are
            committed to making choices that are better for you and the
            planet.
          </p>
        </div>
      </div>
      <div className="row text-center">
        <h3 className="fw-bold mb-4">Why Choose Us</h3>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-4">
              <div className="fs-1 mb-3">&#127811;</div>
              <h5 className="fw-bold">Sustainable Materials</h5>
              <p className="text-muted small mb-0">
                Responsibly sourced wood and eco-friendly finishes
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-4">
              <div className="fs-1 mb-3">&#128737;</div>
              <h5 className="fw-bold">Artisan Crafted</h5>
              <p className="text-muted small mb-0">
                Handmade by skilled craftspeople who take pride in their work
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body py-4">
              <div className="fs-1 mb-3">&#128666;</div>
              <h5 className="fw-bold">Free Delivery</h5>
              <p className="text-muted small mb-0">
                Complimentary shipping and white-glove assembly on all orders
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
