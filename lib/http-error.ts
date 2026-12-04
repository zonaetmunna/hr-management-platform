// Thrown from services and tenant checks; errorResponse() turns it into JSON.
export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
  }
}
