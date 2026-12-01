const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: "There is an error in the server, please check request.",
  });
};

export default errorHandler;
