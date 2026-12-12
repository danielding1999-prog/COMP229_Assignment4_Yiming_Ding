import unicornbikeImg from "../assets/unicornbikeImg.jpg";

const Home = () => {
  return (
    <main className="page-content home-page">
      <section className="home-card">
        <h2>Home Page</h2>
        <img src={unicornbikeImg} alt="Unicorn Bike" />
        <p>Welcome to Daniel's home page.</p>
      </section>
    </main>
  );
};

export default Home;