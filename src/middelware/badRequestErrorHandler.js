const badRequestErrorHandler = (err, req, res, next) => {
  if (err.name === "BadRequestError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Request body is not valid JSON." });
  }

  next(err);
};

export default badRequestErrorHandler;
