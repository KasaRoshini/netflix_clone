import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import "../../assets/cards/Cards.css"
import  CardsData from  "../../assets/cards/CardsData.js";
import { Link } from "react-router-dom";

const TitleCards = ({title,category}) => {
  const [apiData,setApiData]=useState([]);
  const cardsRef= useRef();
  const options = {
    method: "GET",
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZGI5Y2YwYjAzNDk1ZDI0MmFhYzZlYmFmYTI1YWY0MSIsIm5iZiI6MTc1NjMwNjg2Ni43OTcsInN1YiI6IjY4YWYxZGIyOGE1ZjIzNjk0ZGZhOTJjZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.mnFAlJCBFsdAjkmdJs8UyhvqtoEMAsWi6G555jvYWjE'
    },
  };
  const handleWheel =(event)=>{
    event.preventDefault();
    if(cardsRef.current){
      cardsRef.current.scrollLeft += event.deltaY;
    }
  };
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category || "now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(data =>{
      console.log(data.results);
      setApiData(data.results || []);
    })
    .catch(err => console.error(err));
    const currentRef=cardsRef.current;
    if(currentRef)
      currentRef.addEventListener("wheel",handleWheel);
  },[]);
  return (
    <div className="TitleCards">
      <h2>{title || "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card) => (
          <Link to={`/player/${card.id}`} className="card" key={card.id}>
            <img
              src={card.backdrop_path? `https://image.tmdb.org/t/p/w500${card.backdrop_path}` : "/placeholder.png" }
              alt={card.original_title}
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default TitleCards;
