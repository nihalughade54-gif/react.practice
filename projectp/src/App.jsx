import Card from './components/Card'



const App = () => {



const jobs = [
  {
    brandlogo: "https://logo.clearbit.com/google.com",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/amazon.com",
    name: "Amazon",
    datePosted: "2 weeks ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/microsoft.com",
    name: "Microsoft",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/meta.com",
    name: "Meta",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/apple.com",
    name: "Apple",
    datePosted: "10 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/netflix.com",
    name: "Netflix",
    datePosted: "4 weeks ago",
    post: "UI/UX Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$45/hour",
    location: "Remote, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/nvidia.com",
    name: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Pune, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/adobe.com",
    name: "Adobe",
    datePosted: "2 days ago",
    post: "Web Developer",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$25/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/ibm.com",
    name: "IBM",
    datePosted: "8 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hour",
    location: "Chennai, India"
  },
  {
    brandlogo: "https://logo.clearbit.com/salesforce.com",
    name: "Salesforce",
    datePosted: "10 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Hyderabad, India"
  }
];

console.log(jobs)


  return (
     <div className='aim'>
     {jobs.map(function(elem){

      return <Card  name={elem.name} post={elem.post} />

     })}
 
    </div>
  )
}
 

export default App
