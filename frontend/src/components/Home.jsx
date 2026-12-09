import SiteFooter from "./SiteFooter.jsx";
import "./Home.css";
import RecallsAbout from "./recalls/RecallsAbout.jsx";
import RestaurantAbout from "./inspections/RestaurantAbout.jsx";

function Home() {
  return (
    <>
      <main>
        <section className="home-hero">
          <h1>IS IT SAFE?</h1>
        </section>

        <section className="home-intro">
          <p>
            Do you love going out to eat? Or are you more of a cook-at-home
            person? Either way, if you love to eat, you’re in the right place.
            SafeBite brings together food recalls and Boston restaurant
            inspection records so you can eat safely, wherever your meal comes
            from. Create your own grocery list to see if anything you bought has
            been recalled, and check out your favorite restaurants or discover
            new ones.
          </p>
          <p className="home-intro-tagline">
            We’re here for you. Eat safe with SafeBite.
          </p>
        </section>

        <div className="home-about">
          <RecallsAbout />
          <RestaurantAbout />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
Home.propTypes = {};

export default Home;
