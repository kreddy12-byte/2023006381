const axios = require("axios");
const {
  CLIENT_ID,
  CLIENT_SECRET,
  ACCESS_TOKEN
} = require("./credentials");

async function Log(stack, level, pkg, message) {
  try {
   console.log({
  Authorization: `Bearer ${ACCESS_TOKEN}`,
  clientID: CLIENT_ID,
  clientSecret: CLIENT_SECRET
});
    console.log("AUTH HEADER =", `Bearer ${ACCESS_TOKEN}`);
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack : "Backend",
        level : "info",
        package: "handler",
        message : "Testing logging middleware"
      },
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log Success:", response.data);
    return response.data;
  } catch (error) {
  console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
}
}

module.exports = Log;
Log(
  "backend",
  "info",
  "handler",
  "Testing logging middleware"
);