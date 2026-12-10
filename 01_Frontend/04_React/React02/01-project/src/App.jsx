// cd 01-project
// cd ..
// git init
// git add .
// git commit -m "first commit"
// git branch -M main
// git remote add origin
// git push -u origin main
// npm install
// npm create vite
// npm run dev

import Card from './components/Card.jsx'

const App = () => {
  return (
    <div className="parent">
      <Card user="Kapil Singh" age={25} img="https://cdn.prod.website-files.com/62d84e447b4f9e7263d31e94/6399a4d27711a5ad2c9bf5cd_ben-sweet-2LowviVHZ-E-unsplash-1.jpeg" />
      <Card user="John Doe" age={20} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDpZmR3BvJYT4JDYFTYxxjdedObZYJzKqZf_uVTgXqmQ&s=10" />
      <Card user="Jane Smith" age={30} img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLcFva_FUOwJtZDl1w2lXGdE_LC7fzUZ7IiJV4X9yPZg&s=10" />
    </div>
  )
}

export default App