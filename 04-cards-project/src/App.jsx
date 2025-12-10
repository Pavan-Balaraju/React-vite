import BsestFoods from "./components/BsestFoods";
import Cards from "./components/Cards";

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    companyName: "Apple",
    datePosted: "5 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 75,
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://s3-alpha.figma.com/hub/file/6055265191/97a0b7ac-13bb-4f59-986e-8c3e960435fd-cover.png",
    companyName: "Google",
    datePosted: "3 weeks ago",
    post: "Software Engineer (Frontend)",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 68,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://thumbs.dreamstime.com/b/amazon-logo-white-background-montreal-canada-july-printed-paper-98221126.jpg",
    companyName: "Amazon",
    datePosted: "2 days ago",
    post: "Cloud Support Associate",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 42,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShBu0cnozmDr454aSmHhedZltGVgU8fTfZwA&s",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://blog.logomyway.com/wp-content/uploads/2021/11/meta-logo.png",
    companyName: "Meta",
    datePosted: "10 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 80,
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/020/336/373/non_2x/netflix-logo-netflix-icon-free-free-vector.jpg",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 85,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://cdn.produkto.io/photos/2025/04/22/tesla-logo-2017.webp",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 58,
    location: "Austin, USA"
  },
  {
    brandLogo: "https://m.media-amazon.com/images/I/51ShDyHtvzL.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg",
    companyName: "Oracle",
    datePosted: "3 weeks ago",
    post: "Backend Developer (Java)",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 48,
    location: "London, UK"
  },
  {
    brandLogo: "https://agilebrandguide.com/wp-content/uploads/2025/02/2945134.webp",
    companyName: "SAP",
    datePosted: "9 days ago",
    post: "Cloud DevOps Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 52,
    location: "Berlin, Germany"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-KFa0Xg2y04Ib0ow_6Qp3nBaGXjFu_nxkgg&s",
    companyName: "IBM",
    datePosted: "2 days ago",
    post: "AI Research Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 72,
    location: "New York, USA"
  }
];

const bestFoods = [
  {
    foodImage: "https://images.unsplash.com/photo-1728910107534-e04e261768ae?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    foodName: "Butter Chicken (Murgh Makhani)",
    datePosted: "5 days ago",
    ingredients: "Marinated chicken, tomatoes, butter, cream, spices",
    tag1: "Dinner",
    tag2: "Non-Veg",
    priceUSD: 18,
    location: "Delhi, India"
  },
  {
    foodImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXbg9_BJKxH4-h9FWkNXqEHn8I0aK2Ruhmfw&s",
    foodName: "Hyderabadi Dum Biryani",
    datePosted: "2 weeks ago",
    ingredients: "Basmati rice, marinated chicken/mutton, saffron, fried onions",
    tag1: "Lunch",
    tag2: "Royal Dish",
    priceUSD: 22,
    location: "Hyderabad, India"
  },
  {
    foodImage: "https://lentillovingfamily.com/wp-content/uploads/2025/08/paneer-tikka-2.jpg",
    foodName: "Paneer Tikka",
    datePosted: "8 days ago",
    ingredients: "Paneer cubes, yogurt, chili, turmeric, bell peppers",
    tag1: "Appetizer",
    tag2: "Veg",
    priceUSD: 12,
    location: "Mumbai, India"
  },
  {
    foodImage: "https://www.cookwithmanali.com/wp-content/uploads/2020/05/Masala-Dosa.jpg",
    foodName: "Masala Dosa",
    datePosted: "3 weeks ago",
    ingredients: "Rice batter, urad dal, potato masala, ghee",
    tag1: "Breakfast",
    tag2: "South Indian",
    priceUSD: 10,
    location: "Bengaluru, India"
  },
  {
    foodImage: "https://img.taste.com.au/cjPf9_uA/taste/2025/03/dal-makhani-indian-butter-lentils-2-208408-1.jpg",
    foodName: "Dal Makhani",
    datePosted: "1 week ago",
    ingredients: "Black lentils, kidney beans, butter, cream",
    tag1: "Dinner",
    tag2: "Veg",
    priceUSD: 15,
    location: "Amritsar, India"
  },
  {
    foodImage: "https://saptrishifoods.com/cdn/shop/articles/cholebhature.png?v=1745488999",
    foodName: "Chole Bhature",
    datePosted: "10 days ago",
    ingredients: "Chickpeas curry, fried bhatura bread, spices",
    tag1: "Lunch",
    tag2: "Street Food",
    priceUSD: 11,
    location: "Delhi, India"
  },
  {
    foodImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzjSTAYdIs9x9NM8NwRHvjUUerXoPO1kU3Ig&s",
    foodName: "Chicken Tikka",
    datePosted: "4 days ago",
    ingredients: "Chicken, yogurt, ginger, garlic, tandoor spices",
    tag1: "Appetizer",
    tag2: "Grill",
    priceUSD: 17,
    location: "Lucknow, India"
  },
  {
    foodImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ56R2RwMIajVCU2RGSzwwEbXLCrAxz5Zj1nw&s",
    foodName: "Kashmiri Rogan Josh",
    datePosted: "12 days ago",
    ingredients: "Mutton, Kashmiri chilli, yogurt, cardamom",
    tag1: "Dinner",
    tag2: "Non-Veg",
    priceUSD: 20,
    location: "Srinagar, India"
  },
  {
    foodImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1b_FOBgouyPPDPOKpZ1KihH8in0hDNmUZvA&s",
    foodName: "Pav Bhaji",
    datePosted: "9 days ago",
    ingredients: "Mixed mashed vegetables, butter, pav buns, masala",
    tag1: "Snack",
    tag2: "Street Food",
    priceUSD: 9,
    location: "Mumbai, India"
  },
  {
    foodImage: "https://cdn.shopify.com/s/files/1/1785/5627/t/60/assets/origin_and_history_of_tandoori_roti_vs_naan-1694240461755_1000x.jpg?v=1694240463",
    foodName: "Tandoori Naan",
    datePosted: "6 days ago",
    ingredients: "Wheat flour, yogurt, yeast, tandoor",
    tag1: "Side",
    tag2: "Bread",
    priceUSD: 4,
    location: "Punjab, India"
  }
];




  return (
    <div className="parent">
        {
          jobOpenings.map(function(elem, idx){

            return  <div key={idx}>
            
              <Cards key={idx} company={elem.companyName} datepost = {elem.datePosted} post = {elem.post} img = {elem.brandLogo} logo ={elem.brandLogo} tagone = {elem.tag1} tag2 = {elem.tag2} payout = {elem.pay} loc = {elem.location} />
            
            
            </div>
          })
        }

        {          bestFoods.map(function(elem, idx){

            return  <div key={idx}>
            
              <BsestFoods key={idx} foodName={elem.foodName} datepost = {elem.datePosted} ingredients = {elem.ingredients} foodImage = {elem.foodImage} tagone = {elem.tag1} tag2 = {elem.tag2} priceUSD = {elem.priceUSD} loc = {elem.location} />

            </div>
          })
        }
    </div>
  )
}

export default App