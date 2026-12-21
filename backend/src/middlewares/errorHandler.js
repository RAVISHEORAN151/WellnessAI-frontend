export const notFound = (req, res) =>
  res.status(404).json({ statusCode: 404, data: null, message: "Route not found", success: false });

export const errorHandler = (err, req, res, next) => {
  let status = err.statusCode || err.status || 500;
  if (err.code === 11000) status = 409;
  if (err.name === "CastError" || err.name === "ValidationError") status = 400;
  if (err.name === "MulterError") status = 400;

  const message = status === 500 ? "Something went wrong" : err.message;
  if (status === 500) console.error(err);

  res.status(status).json({ statusCode: status, data: null, message, success: false });
};