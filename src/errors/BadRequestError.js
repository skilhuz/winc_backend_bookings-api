// Gentle self reminder that classes are capitalized first like in react,
// Fight the urge to camelCase and if there are code breaks occuring then
// probably first thing to check is class files to see if you camelcased irresponsibly.

class BadRequestError extends Error {
  constructor(message) {
    super(message);
    this.name = "BadRequestError";
  }
}

export default BadRequestError;
