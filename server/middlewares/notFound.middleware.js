const RouteNotFound = (req, res, next)=>{
  res.status(400).json({
    success: false,
    message: "Route not found"
  })
}

export default RouteNotFound;