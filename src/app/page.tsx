import { API_BASE_URL } from "../config/constants";

export default function Home() {
  console.log(process.env.NODE_ENV);
  return (
    <div>
      <h1>Hii Welcome to Home Page</h1>
      {process.env.NODE_ENV == "development" ? (
        <h2>You are on developement mode</h2>
      ) : (
        <h2>You are on Production mode</h2>
      )}
      {API_BASE_URL}
    </div>
  );
}
