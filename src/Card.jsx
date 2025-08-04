import profilePic from './assets/profile.jpg'

function Card(){

    const imageUrl ='../src/assets/profile.jpg';

    const handleClick = (event) => event.target.style.display = "none"
    return (
      //use className instead of class
      <div className="card">
        <img
          onClick={(event) => handleClick(event)}
          className="card-image"
          src={imageUrl}
          alt="profile picture"
        />
        <h2 className="card-title">Nur Fatin Nabila</h2>
        <p className="card-text">I am a Computer Science Student at IIUM</p>
      </div>
    );
}
export default Card