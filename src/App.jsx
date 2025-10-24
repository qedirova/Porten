import Collection2018 from "./components/Collection2018";
import Navbar from "./components/Navbar";
import NewCollection from "./components/NewCollection";
import Porten from "./components/Porten";
import TopNav from "./components/TopNav";
import Watches from "./components/Watches";
import Brands from "./components/Brands";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <TopNav />
      <Navbar />
      <Porten />
      <NewCollection />
      <Collection2018 />
      <Watches />
      <Brands />
      <Footer />
    </div>
  );
}
