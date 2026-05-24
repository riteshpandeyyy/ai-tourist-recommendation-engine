const destinations = [

  {
    name: "Manali",
    season: "Summer",
    budget: "Low",
    type: "Mountain",
    duration: "3 Days",
    group: "Friends",
    transport: "Road Trip",
    weather: "Cold",
    tags: ["snow", "mountain", "nature", "trekking"],
    image: "/images/manali.jpg",
    description: "Beautiful hill station with cool weather.",
    activities: ["Trekking", "Camping", "River Rafting"]
  },

  {
    name: "Shimla",
    season: "Summer",
    budget: "Medium",
    type: "Peaceful",
    duration: "Weekend",
    group: "Family",
    transport: "Train",
    weather: "Moderate",
    tags: ["nature", "peaceful", "family", "shopping"],
    image: "/images/shimla.jpg",
    description: "Relaxing mountain destination.",
    activities: ["Toy Train", "Nature Walk", "Shopping"]
  },

  {
    name: "Goa",
    season: "Winter",
    budget: "Medium",
    type: "Beach",
    duration: "1 Week",
    group: "Friends",
    transport: "Flight",
    weather: "Hot",
    tags: ["beach", "nightlife", "party", "water sports"],
    image: "/images/goa.jpg",
    description: "Best destination for beaches and nightlife.",
    activities: ["Water Sports", "Nightlife", "Beach Party"]
  },

  {
    name: "Leh Ladakh",
    season: "Summer",
    budget: "High",
    type: "Adventure",
    duration: "1 Week",
    group: "Solo",
    transport: "Road Trip",
    weather: "Cold",
    tags: ["bike trip", "snow", "adventure", "mountains"],
    image: "/images/ladakh.jpg",
    description: "Adventure paradise with mountains.",
    activities: ["Bike Riding", "Camping", "Photography"]
  },

  {
    name: "Kerala",
    season: "Monsoon",
    budget: "Medium",
    type: "Peaceful",
    duration: "3 Days",
    group: "Couple",
    transport: "Flight",
    weather: "Moderate",
    tags: ["nature", "backwaters", "relaxation", "greenery"],
    image: "/images/kerala.jpg",
    description: "Backwaters and greenery for peaceful vacations.",
    activities: ["Houseboat", "Ayurveda", "Nature"]
  },

  {
    name: "Rishikesh",
    season: "Winter",
    budget: "Low",
    type: "Adventure",
    duration: "Weekend",
    group: "Friends",
    transport: "Road Trip",
    weather: "Cold",
    tags: ["rafting", "camping", "adventure", "spiritual"],
    image: "/images/rishikesh.jpg",
    description: "Adventure and spiritual destination.",
    activities: ["River Rafting", "Camping", "Bungee Jumping"]
  },

  {
    name: "Jaipur",
    season: "Winter",
    budget: "Medium",
    type: "Historical",
    duration: "3 Days",
    group: "Family",
    transport: "Train",
    weather: "Moderate",
    tags: ["forts", "history", "culture", "shopping"],
    image: "/images/jaipur.jpg",
    description: "Historic pink city of India.",
    activities: ["Fort Visits", "Shopping", "Local Food"]
  },

  {
    name: "Agra",
    season: "Winter",
    budget: "Low",
    type: "Historical",
    duration: "Weekend",
    group: "Couple",
    transport: "Train",
    weather: "Moderate",
    tags: ["taj mahal", "history", "architecture"],
    image: "/images/agra.jpg",
    description: "Home of the Taj Mahal.",
    activities: ["Taj Mahal Visit", "Photography", "Street Food"]
  },

  {
    name: "Varanasi",
    season: "Winter",
    budget: "Low",
    type: "Spiritual",
    duration: "3 Days",
    group: "Family",
    transport: "Train",
    weather: "Moderate",
    tags: ["ghats", "temples", "spiritual", "culture"],
    image: "/images/varanasi.jpg",
    description: "Ancient spiritual city on the Ganga.",
    activities: ["Ganga Aarti", "Temple Visits", "Boat Ride"]
  },

  {
    name: "Darjeeling",
    season: "Spring",
    budget: "Medium",
    type: "Mountain",
    duration: "3 Days",
    group: "Couple",
    transport: "Train",
    weather: "Cold",
    image: "/images/darjeeling.jpg",
    tags: ["tea gardens", "nature", "mountains"],
    description: "Famous for tea gardens and mountain views.",
    activities: ["Toy Train", "Tea Gardens", "Photography"]
  },

  {
    name: "Munnar",
    season: "Monsoon",
    budget: "Medium",
    type: "Peaceful",
    duration: "Weekend",
    group: "Couple",
    transport: "Road Trip",
    weather: "Cold",
    image: "/images/munnar.jpg",
    tags: ["greenery", "tea gardens", "nature"],
    description: "Beautiful hill station in Kerala.",
    activities: ["Tea Garden Tour", "Nature Walk", "Sightseeing"]
  },

  {
    name: "Ooty",
    season: "Summer",
    budget: "Medium",
    type: "Mountain",
    duration: "Weekend",
    group: "Family",
    transport: "Train",
    weather: "Cold",
    image: "/images/ooty.jpg",
    tags: ["lake", "nature", "mountains"],
    description: "Popular hill station in Tamil Nadu.",
    activities: ["Boating", "Botanical Garden", "Photography"]
  },

  {
    name: "Coorg",
    season: "Monsoon",
    budget: "Medium",
    type: "Peaceful",
    duration: "3 Days",
    group: "Couple",
    transport: "Road Trip",
    weather: "Moderate",
    image: "/images/coorg.jpg",
    tags: ["coffee", "nature", "waterfalls"],
    description: "Scenic coffee plantations and waterfalls.",
    activities: ["Coffee Estate Visit", "Trekking", "Waterfalls"]
  },

  {
    name: "Pondicherry",
    season: "Winter",
    budget: "Medium",
    type: "Beach",
    duration: "Weekend",
    group: "Couple",
    transport: "Road Trip",
    weather: "Hot",
    image: "/images/pondicherry.jpg",
    tags: ["beach", "french architecture", "peaceful"],
    description: "French-style coastal town.",
    activities: ["Beach Walk", "Cafe Visit", "Cycling"]
  },

  {
    name: "Andaman",
    season: "Winter",
    budget: "High",
    type: "Beach",
    duration: "1 Week",
    group: "Couple",
    transport: "Flight",
    weather: "Hot",
    image: "/images/andaman.jpg",
    tags: ["islands", "scuba diving", "beach"],
    description: "Tropical island destination.",
    activities: ["Scuba Diving", "Snorkeling", "Beach Relaxation"]
  },
{
  name: "Mussoorie",
  season: "Summer",
  budget: "Low",
  type: "Mountain",
  duration: "Weekend",
  group: "Family",
  transport: "Road Trip",
  weather: "Cold",
  image: "/images/mussoorie.jpg",
  tags: ["nature", "waterfalls", "mountains"],
  description: "Queen of hills with beautiful valleys.",
  activities: ["Cable Car", "Nature Walk", "Shopping"]
},

{
  name: "Nainital",
  season: "Summer",
  budget: "Medium",
  type: "Mountain",
  duration: "3 Days",
  group: "Couple",
  transport: "Road Trip",
  weather: "Cold",
  image: "/images/nainital.jpg",
  tags: ["lake", "nature", "peaceful"],
  description: "Famous lake city in Uttarakhand.",
  activities: ["Boating", "Mall Road", "Sightseeing"]
},

{
  name: "Spiti Valley",
  season: "Summer",
  budget: "High",
  type: "Adventure",
  duration: "1 Week",
  group: "Friends",
  transport: "Road Trip",
  weather: "Cold",
  image: "/images/spitivalley.jpg",
  tags: ["mountains", "bike trip", "adventure"],
  description: "Remote Himalayan adventure destination.",
  activities: ["Camping", "Bike Riding", "Photography"]
},

{
  name: "Bir Billing",
  season: "Spring",
  budget: "Medium",
  type: "Adventure",
  duration: "Weekend",
  group: "Friends",
  transport: "Road Trip",
  weather: "Moderate",
  image: "/images/birbilling.jpg",
  tags: ["paragliding", "adventure", "nature"],
  description: "India's paragliding capital.",
  activities: ["Paragliding", "Camping", "Trekking"]
},

{
  name: "Haridwar",
  season: "Winter",
  budget: "Low",
  type: "Spiritual",
  duration: "Weekend",
  group: "Family",
  transport: "Train",
  weather: "Moderate",
  image: "/images/haridwar.jpg",
  tags: ["temples", "ganga", "spiritual"],
  description: "Holy city on the banks of Ganga.",
  activities: ["Ganga Aarti", "Temple Visits", "Sightseeing"]
},

{
  name: "Kedarnath",
  season: "Summer",
  budget: "Medium",
  type: "Spiritual",
  duration: "1 Week",
  group: "Family",
  transport: "Road Trip",
  weather: "Cold",
  image: "/images/kedarnath.jpg",
  tags: ["temple", "trekking", "mountains"],
  description: "Sacred Himalayan pilgrimage destination.",
  activities: ["Temple Visit", "Trekking", "Photography"]
},

{
  name: "Udaipur",
  season: "Winter",
  budget: "High",
  type: "Historical",
  duration: "3 Days",
  group: "Couple",
  transport: "Flight",
  weather: "Moderate",
  image: "/images/udaipur.jpg",
  tags: ["palaces", "lake", "romantic"],
  description: "City of lakes and royal palaces.",
  activities: ["Boat Ride", "Palace Tour", "Shopping"]
},

{
  name: "Jaisalmer",
  season: "Winter",
  budget: "Medium",
  type: "Historical",
  duration: "3 Days",
  group: "Friends",
  transport: "Train",
  weather: "Hot",
  image: "/images/jaisalmer.jpg",
  tags: ["desert", "fort", "camel safari"],
  description: "Golden city in Rajasthan desert.",
  activities: ["Desert Safari", "Camping", "Fort Visit"]
},

{
  name: "Hampi",
  season: "Winter",
  budget: "Low",
  type: "Historical",
  duration: "Weekend",
  group: "Solo",
  transport: "Train",
  weather: "Hot",
  image: "/images/hampi.jpg",
  tags: ["ruins", "history", "architecture"],
  description: "Ancient ruins and temples.",
  activities: ["Temple Tour", "Photography", "Cycling"]
},

{
  name: "Amritsar",
  season: "Winter",
  budget: "Low",
  type: "Spiritual",
  duration: "Weekend",
  group: "Family",
  transport: "Train",
  weather: "Moderate",
  image: "/images/amritsar.jpg",
  tags: ["golden temple", "culture", "food"],
  description: "Famous for Golden Temple and Punjabi culture.",
  activities: ["Golden Temple Visit", "Street Food", "Wagah Border"]
},

{
  name: "Kashmir",
  season: "Spring",
  budget: "High",
  type: "Mountain",
  duration: "1 Week",
  group: "Couple",
  transport: "Flight",
  weather: "Cold",
  image: "/images/kashmir.jpg",
  tags: ["snow", "nature", "romantic"],
  description: "Paradise on Earth with valleys and lakes.",
  activities: ["Shikara Ride", "Snow Activities", "Photography"]
},

{
  name: "Auli",
  season: "Winter",
  budget: "High",
  type: "Adventure",
  duration: "Weekend",
  group: "Friends",
  transport: "Road Trip",
  weather: "Snowfall",
  image: "/images/auli.jpg",
  tags: ["skiing", "snow", "mountains"],
  description: "Popular skiing destination in India.",
  activities: ["Skiing", "Cable Car", "Snow Trekking"]
},

{
  name: "Mysore",
  season: "Winter",
  budget: "Medium",
  type: "Historical",
  duration: "Weekend",
  group: "Family",
  transport: "Train",
  weather: "Moderate",
  image: "/images/mysore.jpg",
  tags: ["palace", "culture", "history"],
  description: "Historic city famous for Mysore Palace.",
  activities: ["Palace Visit", "Zoo", "Local Markets"]
},

{
  name: "Mahabaleshwar",
  season: "Monsoon",
  budget: "Medium",
  type: "Peaceful",
  duration: "Weekend",
  group: "Couple",
  transport: "Road Trip",
  weather: "Moderate",
  image: "/images/mahabaleshwar.jpg",
  tags: ["waterfalls", "nature", "strawberries"],
  description: "Beautiful hill station in Maharashtra.",
  activities: ["Boating", "Waterfalls", "Sightseeing"]
},

{
  name: "Alleppey",
  season: "Monsoon",
  budget: "Medium",
  type: "Peaceful",
  duration: "3 Days",
  group: "Couple",
  transport: "Flight",
  weather: "Moderate",
  image: "/images/alleppey.jpg",
  tags: ["backwaters", "houseboat", "nature"],
  description: "Famous Kerala backwater destination.",
  activities: ["Houseboat", "Village Tour", "Nature"]
}

];

export default destinations;