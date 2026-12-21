// TODO: swap these two images for your own screenshots.
// They are placeholders left over from the original template — the filenames
// are reused only because the subject matter happens to match.
import zesteats from '../assets/foodz.png'
import coinvista from '../assets/cryptzzy.png'

// Any link left as "" simply hides that button — nothing renders broken.
const Projectdata = [
  {
    name: "ZestEats",
    desc:
      "Full-stack MERN food ordering app with secure authentication and a role-based admin dashboard. Integrated Stripe payments and real-time order tracking for a complete ordering and checkout flow, fully responsive across devices.",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Stripe"],
    year: "2024",
    github_link: "",   // TODO: paste repo URL
    deployed_link: "", // TODO: paste live URL
    img: zesteats,
  },
  {
    name: "CoinVista",
    desc:
      "Real-time tracker for the top 10 cryptocurrencies using the CoinGecko API, with live price updates. Optimized API calls and Context API state management for a fast, responsive UI on any screen size.",
    stack: ["React.js", "Context API", "CoinGecko API"],
    year: "2023",
    github_link: "",   // TODO: paste repo URL
    deployed_link: "", // TODO: paste live URL
    img: coinvista,
  },
]

export default Projectdata
