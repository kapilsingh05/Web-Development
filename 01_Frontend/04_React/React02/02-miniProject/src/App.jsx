import Card from "./components/card";

import BakeryCard from "./components/BakeryCard";

// function App() {
//   const jobOpenings = [
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxeqPqJ4c7t7bI45kvOC2y--OIDnE-9vF18slA2TEKGQ&s=10",
//     name: "Amazon",
//     datePosted: "5 days ago",
//     post: "Senior UI/UX Designer",
//     tag1: "Part Time",
//     tag2: "Senior Level",
//     pay: "$120/hr",
//     location: "Mumbai, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjiOvp6MXrCUMD7_9x01HieBQHFLPePd8uRokw53_eEcw3O0nXlHEfB1H6&s=10",
//     name: "Google",
//     datePosted: "2 weeks ago",
//     post: "Frontend Developer",
//     tag1: "Full Time",
//     tag2: "Mid Level",
//     pay: "$95/hr",
//     location: "Bengaluru, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk-QAx3_pv1EjNiyRVsPhsSIZC88jdH--frNlkOUFqeg&s=10",
//     name: "Microsoft",
//     datePosted: "3 days ago",
//     post: "Cloud Solutions Architect",
//     tag1: "Full Time",
//     tag2: "Senior Level",
//     pay: "$130/hr",
//     location: "Hyderabad, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5L0PgLgpaUyFHdfLjvtHQoVgFWd8Zyg2JzbkQpxo9Xw&s=10",
//     name: "Spotify",
//     datePosted: "1 week ago",
//     post: "Product Designer",
//     tag1: "Full Time",
//     tag2: "Mid Level",
//     pay: "$88/hr",
//     location: "Pune, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVhxIOBdwbEGXJ4d1Vp-TNJu_0_s7ur-TqW553Idjlxw&s=10",
//     name: "Adobe",
//     datePosted: "4 days ago",
//     post: "Junior Graphic Designer",
//     tag1: "Part Time",
//     tag2: "Junior Level",
//     pay: "$45/hr",
//     location: "Mumbai, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTluh0zSa3EAAkP1U7u2L_Ah9CZqMOlpnd7PtEnhaNoOg&s=10",
//     name: "Netflix",
//     datePosted: "6 days ago",
//     post: "Data Analyst",
//     tag1: "Full Time",
//     tag2: "Mid Level",
//     pay: "$78/hr",
//     location: "Delhi, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Hb7_ZNv0s3GQqLy23bHodIvUSLPFkfvqtP3c-4JBMg&s=10",
//     name: "Airbnb",
//     datePosted: "2 days ago",
//     post: "UX Researcher",
//     tag1: "Contract",
//     tag2: "Senior Level",
//     pay: "$110/hr",
//     location: "Remote, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_PtZgQRlj4f2cszewdCbLUAeDsg8HAn2ShjM9u9IVPA&s=10",
//     name: "Uber",
//     datePosted: "10 days ago",
//     post: "Backend Developer",
//     tag1: "Full Time",
//     tag2: "Junior Level",
//     pay: "$62/hr",
//     location: "Chennai, India",
//   },
//   {
//     brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/065/386/871/small_2x/figma-logo-icon-figma-app-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png",
//     name: "Figma",
//     datePosted: "1 week ago",
//     post: "Design Systems Engineer",
//     tag1: "Full Time",
//     tag2: "Senior Level",
//     pay: "$115/hr",
//     location: "Remote, India",
//   },
//   {
//     brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXV39UftpGdqf5wrZARYSAapWrwakfxgcidukH9oQZqg&s=10",
//     name: "Notion",
//     datePosted: "3 weeks ago",
//     post: "Content Designer",
//     tag1: "Part Time",
//     tag2: "Mid Level",
//     pay: "$70/hr",
//     location: "Jaipur, India",
//   },
// ];
//   return (
//     console.log(jobOpenings),
//     <div className="parent">
//       {jobOpenings.map(function(job){
//         return <Card brandLogo={job.brandLogo} name={job.name} datePosted={job.datePosted} post={job.post} tag1={job.tag1} tag2={job.tag2} pay={job.pay} location={job.location} />
//       })}
//     </div>
//   );
// }

function App() {
  return (
    <div>
      <BakeryCard />
    </div>
  );
}


export default App;
