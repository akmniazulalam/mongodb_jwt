function testMiddleware(req, res, next) {
  if(req.headers.authorization == 1234567) {
    next()
  }
  else{
    res.send("error")
  }
}

module.exports = testMiddleware;
