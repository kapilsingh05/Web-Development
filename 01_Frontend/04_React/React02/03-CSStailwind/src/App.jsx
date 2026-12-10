import Section1 from "./components/Page1/Section1";

const App = () => {
  const users = [
    { id: 1, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWthljpfbeNRfY-x8bfWkRySfKC_uI-3fufvq_QIuV2A&s=10", 
      tag: "Satisfied", 
      intro: "" },
    { id: 2, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFRSWz_5bRxOuMcD1q4pm5tXAxqpNlZlr8loPL0ToL8g&s=10", 
      tag: "Underserved", 
      intro: "" },
    { id: 3, 
      img: "https://img.magnific.com/free-photo/brunette-business-woman-with-wavy-long-hair-blue-eyes-stands-holding-notebook-hands_197531-343.jpg?semt=ais_hybrid&w=740&q=80", 
      tag: "Underbanked", 
      intro: "" },
    { id: 4, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-0-v3JIKAjzE0qGd9Sa56-c0oYRedBkrcS8iwtKUr5Q&s=10", 
      tag: "Underground", 
      intro: "" },
    { id: 5, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_FGiNGTqln2ErHuetkPeh95Ur5_IBhtZnyd7_YNi0YQ&s=10",
      tag: "average", 
      intro: "" },
  ];

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App; 