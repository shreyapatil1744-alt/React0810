import Header from "./component/Header";
import Footer from "./component/Footer";
import ProfileCard from "./component/ProfileCard";
import"./App.css";

function App() {
  return(
    <div>
      <Header/>

      <ProfileCard
       name="ABC"
       age="22"
      course="Bcs"
      />

      <ProfileCard
      name="XYZ"
      age="23"
      course="Bca"
      />
      
      <Footer/>
    </div>
  );
}
export default App;