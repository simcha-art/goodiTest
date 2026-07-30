function logger(req, res, next) {
    console.log(`| ${req.method} | ${req.url}|`,"| body: ",req.body, "| query: ",req.query ," |")
    next()
}

function errorHandler(err, req, res, next) {
    console.log(err)
    res.status(err.status || 500).send(JSON.stringify({error: err.message || "Internal server error"}))
}

export {logger, errorHandler}