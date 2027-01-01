import Card from './components/Card'



const App = () => {



const jobs = [
  {
    brandlogo: "https://w7.pngwing.com/pngs/326/85/png-transparent-google-logo-google-text-trademark-logo-thumbnail.png",
    name: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://static.vecteezy.com/system/resources/thumbnails/019/766/223/small_2x/amazon-logo-amazon-icon-transparent-free-png.png",
    name: "Amazon",
    datePosted: "2 weeks ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAhFBMVEXz8/OBvAYFpvD/ugjzUyX39fjz9/jz+/359v399/Py9v329fPz9fjzp5m51Zh6uQDzeF39xFUAo/CYy/H51ZjzTRibx1VUtPDzRgfzo5XztqvF26nzPwDzcFOWxUup0vL9wkv42qkAn/Dzz8nY5cjzlIGsz3t2wPH7zXf/tADI4PP25MhvHns7AAABFUlEQVR4nO3aSQ6CQABEURTBgcYBJwRUnKf7389Ia0Kvi4XG/w9QeQcozyP6n0I1OxOIGcd0WMVSWaUK8qHWsa4KV0WqVKy7r5neZqQ1DOqoOO0ozccWtWhJgQIFChQoUKBAgQIFChQoUKBAgQIFChQoUKBAgQIFChQoUKBAgQL1q6hirpR+UKMmUdl6LHWy/6nzQmqT11Fe2NX6PM16Wo6JqPGivpidMQMt51IZbZdal0plruVEqdzVVdF0nyjtlxVqUN58pdvMRSVtpeSNmkgm3wcFChQoUKBAgQIFChQoUKBAgQIFChQoUKBAgQIFChQoUKBAgQIF6kdR3/gKuk+1ttFrxuxmWg/31aVmZ4yaR/Q/PQENdjBkmEq+MgAAAABJRU5ErkJggg==",
    name: "Microsoft",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "data:image/jpeg;base64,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",
    name: "Meta",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8ISHLYYTtNVfZBbVOk1F5jKpDvy-4UKpd4hl9xRi3Aw&s=10",
    name: "Apple",
    datePosted: "10 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjGk5g00BgxAC8aoPmj1DpGgNqKIqt2F2JPvMS1epIOg&s=10",
    name: "Netflix",
    datePosted: "4 weeks ago",
    post: "UI/UX Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$45/hour",
    location: "Remote, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1wyTs0OpHtVfynB6iJELcxluTW4bmGu1lIfZgAutYHw&s=10",
    name: "NVIDIA",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Pune, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeuSb1asI5aTr7NOszh66cf0sqJRgp96qHhnH6WyczhA&s=10",
    name: "Adobe",
    datePosted: "2 days ago",
    post: "Web Developer",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$25/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3oty8n7SALHVTKTCmsJKjyhaZ2hyGPidreKWPw-B4Sw&s=10",
    name: "IBM",
    datePosted: "8 weeks ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hour",
    location: "Chennai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYtYsHry4YPLcZO3SSyDIbdEr3moZI90rhWW2t5kPKmQ&s=10",
    name: "Salesforce",
    datePosted: "10 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Hyderabad, India"
  }
];

console.log(jobs);


  return (
     <div className='aim'>
     {jobs.map(function(elem,idx){
      
      return  <div key={idx}> 
         <Card  name={elem.name} post={elem.post}  tag1={elem.tag1} tag2={elem.tag2} 
         pay={elem.pay} brandlogo={elem.brandlogo} datePosted={elem.datePosted} 
         location={elem.location} />
      </div>

     })}
 
    </div>
  )
}
 

export default App
 