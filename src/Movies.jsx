import React ,{useState}from 'react'
import { movies } from './data.js'

export const Movies = () => {
  const [movieList, setmovieList] = useState(movies);
  const filterByCategory = (cat) =>{
    setmovieList(movies.filter((data)=> data.category == cat))
  }
  return (
    <>
        {/* Header Section Buttons */}
      <div className='my-3' style={{ width: '1000px', margin: 'auto' }}>
        <div className='mx-auto text-center'>
          <button onClick={()=>setmovieList(movies)} type="button" className="btn btn-outline-primary mx-3 mx">All</button>
         
          <button onClick={()=>filterByCategory("Action")} type="button" className="btn btn-outline-primary mx-3 mx">Action</button>
         
          <button onClick={()=>filterByCategory("Thriller")} type="button" className="btn btn-outline-light mx-3 mx">Thriller</button>
          <button onClick={()=>filterByCategory("Animation")} type="button" className="btn btn-outline-info mx-3 mx">Animation</button>
          <button onClick={()=>filterByCategory("Horror")} type="button" className="btn btn-outline-warning mx-3 mx">Horror</button>
          <button onClick={()=>filterByCategory("Drama")} type="button" className="btn btn-outline-info mx-3 mx">Drama</button>
          <button onClick={()=>filterByCategory("Sci-Fi")} type="button" className="btn btn-outline-light mx-3 mx">Sci-Fi</button>
          {/* <button type="button" className="btn btn-outline-dark mx-3 mx">Dark</button>  I am gonna use this button later on to switch to dark and light mode*/}
        </div>
      </div>
    
    <div style={{display:'flex',
      justifyContent:'center',
      alignItems:'center',
      flexWrap:'wrap',
     marginTop:"1.5rem",
      textAlign:'center',
      width:"1300px",
      
      margin:"auto"
    }}
    >
{movieList.map((data) => (
  <div key={data.id} style={{maxWidth:"280px",textAlign:'center'}}>
<div style={{padding:"10px"}} className='hover'>
  <img src={data.poster_path} alt="" style={{width:"200px", height:"280px",border:"1px solid yellow", borderRadius:"10px",}} />
</div>
<h3>{data.title}</h3>
<p>{data.release_date}</p>
</div>))}
    </div>
    </>
  )
}

