import CountUp from "react-countup";

function Stats() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row text-center">

          <div className="col-md-3">
            <div className="card shadow p-4">
              <h2 className="text-primary">500+</h2>
              <p>Companies</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow p-4">
              <h2 className="text-success">10,000+</h2>
              <p>Internships</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow p-4">
              <h2 className="text-warning">25,000+</h2>
              <p>Students</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow p-4">
              <h2 className="text-danger">95%</h2>
              <p>Placement Rate</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Stats;