function FeaturedCategories() {

  const categories = [
    { icon: "💻", title: "Software Development", jobs: "1500+ Internships" },
    { icon: "🤖", title: "Artificial Intelligence", jobs: "600+ Internships" },
    { icon: "📊", title: "Data Science", jobs: "850+ Internships" },
    { icon: "☁️", title: "Cloud Computing", jobs: "420+ Internships" },
    { icon: "🔐", title: "Cyber Security", jobs: "310+ Internships" },
    { icon: "📱", title: "Android Development", jobs: "700+ Internships" }
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container">

        <h2 className="text-center fw-bold mb-5">
          Featured Categories
        </h2>

        <div className="row">

          {categories.map((item,index)=>(
            <div className="col-md-4 mb-4" key={index}>

              <div className="card shadow text-center p-4 h-100">

                <h1>{item.icon}</h1>

                <h4>{item.title}</h4>

                <p>{item.jobs}</p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedCategories;