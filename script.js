const spaceContainerISS = document.getElementById("craft-iss");
const spaceContainerTian = document.getElementById("craft-tiangong");
const allCrafts = document.querySelectorAll(".craft");

function checkForAstronauts(button) {
  button.style.display = "none"; // hide button

  //   The line below will pull the data from the API
  fetch(
    "https://corquaid.github.io/international-space-station-APIs/JSON/people-in-space.json"
  )
    //   The line below will pull the data from the locally stored JSON file
    //   fetch("/ex-json/astros.json")
    .then(response => {
      return response.json();
    })
    .then(data => {
      console.log(data);

      // Update the Message
      document.getElementById(
        "status"
      ).innerHTML = `may their ${data.number} adventurous spirits be victorious!`;

      // Add each Astronaut to their craft
      var astros = data.people;
      astros.forEach(astro => {
        AddAstro(astro);
      });
    })
    .catch(error => {
      console.error("Error loading JSON:", error);
    });
}

function AddAstro(astro) {
  let img = document.createElement("img");
  // div.classList.add("astro");
  img.src = astro.image;
  if (astro.iss == true) {
    spaceContainerISS.appendChild(img);
  } else {
    spaceContainerTian.appendChild(img);
  }
}
