import { useState } from 'react'
import './App.css'
import { MdOutlineLocalMovies } from "react-icons/md";
import { FaSearch } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

function App() {
  const [movieName, setMovieName] = useState('')
  const [movies, setMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)

  const searchMovie = async () => {
    if (!movieName.trim()) {
      toast.info("Please enter a movie name!!")
      return
    }
    const response = await fetch(
      `https://www.omdbapi.com/?s=${movieName}&apikey=f28eabc0`
    )
    const data = await response.json()
    //console.log(data);

    if (data.Response === 'True') {
      setMovies(data.Search)
      setSelectedMovie(null)
    } else {
      setMovies([])
      setSelectedMovie(null)
      toast.error("Movie not found!!")
    }

  }
  const viewMovieDetails = async(imdbID)=>{
    //console.log("Clicked movie:", imdbID)
    const response = await fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=f28eabc0`)
    const data = await response.json()
    //console.log("Movie details:", data)
    if(data.Response === 'True'){
      setSelectedMovie(data)
    }else{
      toast.error("Movie details not found!!")
    }
  }
  return (
    <div className="app" style={{ minHeight: '100vh' }}>
      <div className="container">
        <div className='d-flex justify-content-center align-items-center flex-column' style={{ minHeight: '100vh' }}>
          <h1 className='fs-1 fw-bold'>Dheyflix<MdOutlineLocalMovies /></h1>
          <p className='text-secondary mb-4'>Search for your favourite movie</p>

          <div className="d-flex justify-content-center align-items-center w-100" style={{ maxWidth: '500px' }}>
            <input value={movieName} type="text" placeholder='Enter the movie name' className='form-control movie-input' onChange={(e) => setMovieName(e.target.value)} 
                   onKeyDown={(e)=>{if(e.key==="Enter"){
                    searchMovie()
                   }}}/>
            <FaSearch style={{ marginLeft: '-30px', color: '#3b2371', cursor: 'pointer' }} onClick={searchMovie} />
          </div>
          <p className='text-secondary mt-4'>--click search icon to search--</p>  
          {selectedMovie && (
            <div className="mt-4 mb-5 w-100">
              <Card sx={
                {maxWidth:800,margin:'auto',backgroundColor:'#15101f',color:'white',border:'1px solid #3b2371'}
              }>
              <div className="row g-0">
                <div className="col-md-5">
                  <CardMedia
                          component="img"
                          sx={{
                            height:'100%',
                            minHeight:'400px',
                            objectFit:'cover'
                          }}
                          image={selectedMovie.Poster != "N/A" ? selectedMovie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                        />
                    </div>
                    <div className="col-md-7">
                        <CardContent>
                          <Typography gutterBottom variant="h5" component="div" sx={{fontWeight:'bold'}}>
                            {selectedMovie.Title}
                          </Typography>
                          <Typography variant="body1" sx={{ mb: 1 }}>
                            Release Year :{selectedMovie.Year}
                          </Typography>
                          <Typography variant="body1" sx={{ mb: 1 }}>
                            Rating :{selectedMovie.imdbRating}
                          </Typography>
                          <Typography variant="body1" sx={{ mb: 1 }}>
                            Genre :{selectedMovie.Genre}
                          </Typography>
                          <Typography variant="body1" sx={{ mb: 2 }}>
                            Plot :{selectedMovie.Plot}
                          </Typography>
                          <button className="btn btn-outline-light" onClick={()=>setSelectedMovie(null)}>Back To Results</button>
                        </CardContent>
                </div>
              </div>
              </Card>
            </div>
          )}
          <div className="mt-5">
            <div className="row justify-content-center g-4">
              {
                movies.map((movie) => (
                  <div key={movie.imdbID} className="col-12 col-sm-6 col-md-4 col-lg-3">
                    <Card sx={{ maxWidth: 345 , backgroundColor:'#15101f',color:'white',border:'1px solid #3b2371'}}>
                      <CardActionArea onClick={()=>{
                      //console.log("Clicked : ",movie.Title,movie.imdbID);
                      viewMovieDetails(movie.imdbID)
                      }}>
                        <CardMedia
                          component="img"
                          height="340"
                          image={movie.Poster}
                        />
                        <CardContent>
                          <Typography gutterBottom variant="h5" component="div" sx={{fontWeight:'bold'}}>
                            {movie.Title}
                          </Typography>
                          <Typography variant="body2">
                            Release Year :{movie.Year}
                          </Typography>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
