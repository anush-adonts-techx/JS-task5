// Select elements from the DOM
const withHeaderBtn = document.getElementById("with-header");
const withoutHeaderBtn = document.getElementById("without-header");
const outputDiv = document.getElementById("output");

// The API URL we need to fetch
const API_URL = "https://reqres.in/api/users?delay=1";

// Helper function: wait for given milliseconds using Promise
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Core function to fetch users
async function fetchUsers(withHeader) {
  console.log("Fetching users...");
  outputDiv.textContent = "Loading..."; // show loading immediately

  try {
    // Prepare fetch options
    const options = {
      method: "GET",
      headers: {}
    };

    if (withHeader) {
      // Only add header if requested
      options.headers["x-api-key"] = "reqres-free-v1";
    }

    // Make the request
    const response = await fetch(API_URL, options);

    // If response is not OK, throw error to catch block
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // Validate data structure
    if (!data || !data.data || data.data.length === 0) {
      throw new Error("No user data found");
    }

    // Wait 1 extra second after getting response
    await wait(1000);

    // Map full names
    const fullNames = data.data.map(
      (user) => `${user.first_name} ${user.last_name}`
    );

    // Clear previous content
    outputDiv.textContent = "";

    // Display each name on a new line
    fullNames.forEach((name) => {
      const p = document.createElement("p");
      p.textContent = name;
      outputDiv.appendChild(p);
    });

    console.log(data);
    console.log("Done.");
  } catch (error) {
    // Handle all errors: network, API, or empty data
    console.error(error);
    outputDiv.textContent = "No users";
  }
}

// Event listeners for both buttons
withHeaderBtn.addEventListener("click", () => fetchUsers(true));
withoutHeaderBtn.addEventListener("click", () => fetchUsers(false));
