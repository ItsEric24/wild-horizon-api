import http from "node:http";
import { getDataFromDB } from "./db.js";
import {
  getDataByParams,
  getDataByQueryParams,
  sendJSONResponse,
} from "./utils.js";

const app = http.createServer(async (req, res) => {
  const destinations = await getDataFromDB();

  const urlObj = new URL(req.url, `http://${req.headers.host}`);

  const queryObj = Object.fromEntries(urlObj.searchParams);

  if (urlObj.pathname === "/api" && req.method === "GET") {
    const filteredData = getDataByQueryParams(destinations, queryObj);
    sendJSONResponse(res, 200, filteredData);
  } else if (req.url.startsWith("/api/continent")) {
    let continentValue = req.url.split("/")[3];
    let destinationsRequested = getDataByParams(
      destinations,
      "continent",
      continentValue,
    );
    sendJSONResponse(res, 200, destinationsRequested);
  } else if (req.url.startsWith("/api/country")) {
    let countryValue = decodeURIComponent(req.url).split("/")[3];
    console.log(countryValue);
    let destinationsRequested = getDataByParams(
      destinations,
      "country",
      countryValue,
    );
    sendJSONResponse(res, 200, destinationsRequested);
  } else {
    const errorPayload = {
      error: "Not Found",
      message: "The requested route does not exist",
    };
    sendJSONResponse(res, 404, errorPayload);
  }
});

app.listen(8000, () => console.log("Hello, listening from the server"));
