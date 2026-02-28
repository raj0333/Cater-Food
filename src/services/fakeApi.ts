import axios from "axios";

// Create a fake API instance using JSONPlaceholder
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

export interface EventItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  profession: string;
  text: string;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  month: string;
  image: string;
}

export interface Stat {
  id: number;
  value: number;
  label: string;
}

const services: Service[] = [
  { id: 1, title: "Wedding Services", description: "Contrary to popular belief, ipsum is not simply random.", icon: "💒" },
  { id: 2, title: "Corporate Catering", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🏢" },
  { id: 3, title: "Cocktail Reception", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🍸" },
  { id: 4, title: "Bento Catering", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🍱" },
  { id: 5, title: "Pub Party", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🎉" },
  { id: 6, title: "Home Delivery", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🚚" },
  { id: 7, title: "Sit-down Catering", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🍽️" },
  { id: 8, title: "Buffet Catering", description: "Contrary to popular belief, ipsum is not simply random.", icon: "🥘" },
];

const team: TeamMember[] = [
  { id: 1, name: "Henry", role: "Decoration Chef", image: "/images/team-1.jpg" },
  { id: 2, name: "Jemes Born", role: "Executive Chef", image: "/images/team-2.jpg" },
  { id: 3, name: "Martin Hill", role: "Kitchen Porter", image: "/images/team-3.jpg" },
  { id: 4, name: "Adam Smith", role: "Head Chef", image: "/images/team-4.jpg" },
];

const events: EventItem[] = [
  { id: 1, title: "Wedding", category: "Wedding", image: "/images/event-1.jpg" },
  { id: 2, title: "Corporate", category: "Corporate", image: "/images/event-2.jpg" },
  { id: 3, title: "Wedding", category: "Wedding", image: "/images/event-3.jpg" },
  { id: 4, title: "Buffet", category: "Buffet", image: "/images/event-4.jpg" },
  { id: 5, title: "Cocktail", category: "Cocktail", image: "/images/event-5.jpg" },
  { id: 6, title: "Wedding", category: "Wedding", image: "/images/event-6.jpg" },
  { id: 7, title: "Buffet", category: "Buffet", image: "/images/event-7.jpg" },
  { id: 8, title: "Corporate", category: "Corporate", image: "/images/event-8.jpg" },
];

const testimonials: Testimonial[] = [
  { id: 1, name: "John Smith", profession: "Business Owner", text: "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor ut labore et dolore magna aliqua.", image: "/images/testimonial-1.jpg" },
  { id: 2, name: "Sarah Johnson", profession: "Event Planner", text: "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor ut labore et dolore magna aliqua.", image: "/images/testimonial-2.jpg" },
  { id: 3, name: "Mike Williams", profession: "Chef", text: "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor ut labore et dolore magna aliqua.", image: "/images/testimonial-3.jpg" },
  { id: 4, name: "Emily Brown", profession: "Food Critic", text: "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor ut labore et dolore magna aliqua.", image: "/images/testimonial-4.jpg" },
];

const blogs: BlogPost[] = [
  { id: 1, title: "How to get more taste in your food from", date: "16", month: "Sep", image: "/images/blog-1.jpg" },
  { id: 2, title: "How to get more taste in your food from", date: "16", month: "Sep", image: "/images/blog-2.jpg" },
  { id: 3, title: "How to get more taste in your food from", date: "16", month: "Sep", image: "/images/blog-3.jpg" },
];

const stats: Stat[] = [
  { id: 1, value: 689, label: "Happy Customers" },
  { id: 2, value: 107, label: "Expert Chefs" },
  { id: 3, value: 253, label: "Events Complete" },
];

console.log("Fake API Services Data:", services);
console.log("Fake API Team Data:", team);
console.log("Fake API Events Data:", events);
console.log("Fake API Testimonials Data:", testimonials);
console.log("Fake API Blogs Data:", blogs);
console.log("Fake API Stats Data:", stats);

// Fake API calls using axios (hits JSONPlaceholder then returns local data)
export const fetchServices = async (): Promise<Service[]> => {
  await api.get("/posts?_limit=1"); // fake network call
  return services;
};

export const fetchTeam = async (): Promise<TeamMember[]> => {
  await api.get("/users?_limit=1");
  return team;
};

export const fetchEvents = async (): Promise<EventItem[]> => {
  await api.get("/photos?_limit=1");
  return events;
};

export const fetchTestimonials = async (): Promise<Testimonial[]> => {
  await api.get("/comments?_limit=1");
  return testimonials;
};

export const fetchBlogs = async (): Promise<BlogPost[]> => {
  await api.get("/posts?_limit=1");
  return blogs;
};

export const fetchStats = async (): Promise<Stat[]> => {
  await api.get("/todos?_limit=1");
  return stats;
};