import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/backarrow_icon.jpg'
import { useNavigate,useParams } from 'react-router-dom';
const Player = () => {
  const {id}= useParams();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState({
    name:"",
    key:"",
    published_at:"",
    type:""
  });
  const options = {
    method: "GET",
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZGI5Y2YwYjAzNDk1ZDI0MmFhYzZlYmFmYTI1YWY0MSIsIm5iZiI6MTc1NjMwNjg2Ni43OTcsInN1YiI6IjY4YWYxZGIyOGE1ZjIzNjk0ZGZhOTJjZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mnFAlJCBFsdAjkmdJs8UyhvqtoEMAsWi6G555jvYWjE'
    },
  };
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
  },[id]);
  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>(navigate(-1))} />
      {apiData.key ?(
        <iframe width='90%' height='90%'
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title='trailer' frameBorder='0' allowFullScreen></iframe>):(
          <p>Tralier available</p>
      )}
      <div className='player-info'>
        <p>{apiData.published_at}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};
export default Player;
