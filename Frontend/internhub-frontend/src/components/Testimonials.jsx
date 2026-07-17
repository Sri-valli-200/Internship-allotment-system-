function Testimonials(){

const students=[
{
name:"Rahul",
company:"Microsoft",
text:"InternHub helped me secure my dream internship."
},
{
name:"Priya",
company:"Google",
text:"Very easy to apply and track applications."
},
{
name:"Arjun",
company:"Amazon",
text:"Best internship portal for students."
}
];

return(

<section className="py-5 bg-light">

<div className="container">

<h2 className="text-center fw-bold mb-5">
Student Success Stories
</h2>

<div className="row">

{students.map((s,index)=>(

<div className="col-md-4" key={index}>

<div className="card shadow p-4">

<h5>{s.name}</h5>

<h6 className="text-primary">{s.company}</h6>

<p>"{s.text}"</p>

</div>

</div>

))}

</div>

</div>

</section>

);

}

export default Testimonials;