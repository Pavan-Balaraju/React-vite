import React from 'react'
import Card from './components/cards/Card'

const objMovies = [
  { title: 'Inception', rating: 8.8, url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSat3GqG7nk8vaA8OuermODg_MPmwwtwU1omRkNAB5QTNFXg-KZ3zzugkYa12jf2QVDUwQ&usqp=CAU' },
  { title: 'The Dark Knight', rating: 9.0, url: 'dark_knight.jpg' },
  { title: 'Interstellar', rating: 8.6, url: 'interstellar.jpg' },
  { title: 'Parasite', rating: 8.6, url: 'parasite.jpg' },
  { title: 'The Godfather', rating: 9.2, url: 'godfather.jpg' },
  { title: 'Pulp Fiction', rating: 8.9, url: 'pulp_fiction.jpg' },
  { title: 'The Shawshank Redemption', rating: 9.3, url: 'shawshank.jpg' },
  { title: 'Fight Club', rating: 8.8, url: 'fight_club.jpg' },
  { title: 'Forrest Gump', rating: 8.8, url: 'forrest_gump.jpg' }

]




const App = () => {
  return (
    <div className='parent h-full w-full bg-red-900'>
      {objMovies.map(function(elem, idx){

        return <div key={idx}>
          <Card key={idx} title = {elem.title} rating = {elem.rating} url = {elem.url}/>
        </div>

      })}
    </div>
  )
}

export default App