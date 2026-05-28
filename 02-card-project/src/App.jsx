import React from 'react'
import Card from './components/Cards'
const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    nameOfCompany: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    nameOfCompany: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    nameOfCompany: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    nameOfCompany: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    nameOfCompany: "Netflix",
    datePosted: "10 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    nameOfCompany: "Microsoft",
    datePosted: "4 days ago",
    post: "Java Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    nameOfCompany: "NVIDIA",
    datePosted: "6 weeks ago",
    post: "AI Software Engineer",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    nameOfCompany: "Adobe",
    datePosted: "8 days ago",
    post: "UI/UX Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$48/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    nameOfCompany: "Tesla",
    datePosted: "3 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$78/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    nameOfCompany: "IBM",
    datePosted: "12 days ago",
    post: "Cyber Security Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hr",
    location: "Kolkata, India"
  }
];


  return (
    <>
    <div className="parent">
      {jobOpenings.map(function(elem) {
        
        return <Card company={elem.nameOfCompany} logo={elem.brandLogo} date={elem.datePosted} jod={elem.post} t1={elem.tag1} t2={elem.tag2} pay={elem.pay} loc={elem.location} />

        
      })}
      
    </div>
    
      </>
      
    
  )
}

export default App
