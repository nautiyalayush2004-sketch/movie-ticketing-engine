function getMovies(req,res)
{
    const movies=[{
        id:1,
        name:"Interstellar"
    },
{
    id:2,
    name:"Avengers"
}];
res.json(movies);
}
module.exports={getMovies};