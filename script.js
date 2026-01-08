
const url = "https://api.github.com/users/";

const searchBtn = document.getElementById("searchBtn");
const input = document.getElementById("input");
const errorText = document.getElementById("noResults");
errorText.style.scale = "0";


searchBtn.addEventListener("click", () => {
    if (input.value.trim() !== "") {
errorText.style.scale = "0";
        fetchData(url + input.value.trim());
    }
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value.trim() !== "") {
        errorText.style.scale = "0";
        fetchData(url + input.value.trim());
    }
});

async function fetchData(gitUrl){
    try {
        const response = await fetch(gitUrl);
        const data = await response.json();

        console.log(data);
        if (data.message === "Not Found") {
            throw new Error("User not found");
        }
        updateProfile(data);
    } catch (error) {
     console.error(error);
        errorText.style.scale = "1";   
    }
        
}

fetchData(url + "Shubhdwivedii");

function updateProfile(data) {

    const Naam = document.getElementById("Naam");
    const userName = document.getElementById("userName");
    const image = document.getElementById("image");
    const date = document.getElementById("date");
    const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const bio = document.getElementById("bio");
    const repos = document.getElementById("repos");
    const following = document.getElementById("following");
    const followers = document.getElementById("followers");
    const location = document.getElementById("locations");
    const website = document.getElementById("website");
    const twitter = document.getElementById("twitter");
    const company = document.getElementById("company");


    Naam.innerText = data?.name;
    userName.innerText = `@${data?.login}`;
    image.src = `${data.avatar_url}`;
    userName.href = data?.html_url;
    dateSegment = data.created_at.split("T").shift().split("-");
    date.innerText = `Joined ${dateSegment[2]} ${month[dateSegment[1] - 1]} ${dateSegment[0]}`;
    bio.innerText = (data?.bio == null) ? "This Profile has no Bio" : data?.bio;
    repos.innerText = data?.public_repos;
    followers.innerText = data?.followers;
    following.innerText = data?.following;
    location.innerText = (data?.location == null) ? "Not Available" : data?.location;
    twitter.innerText = (data?.twitter_username == null) ? "Not Available" : data?.twitter_username;
    company.innerText = (data?.company == null) ? "Not Available" : data?.company;
    website.innerText = (data?.blog == "") ? "Not Available" : data?.blog;
}

const mode = document.getElementById("mode");
// const mode = modeText.textContent;
console.log(mode, "qwerty");

const root = document.documentElement.style;
let darkMode = false;
const modeIcon = document.getElementById("modeIcon");

function enableDarkMode(){
   
        root.setProperty("--lm-bg", "#141D2F");
        root.setProperty("--lm-bg-content", "#1E2A47");
        root.setProperty("--lm-text", "white")
        root.setProperty("--lm-text-alt","white")
        root.setProperty("--lm-shadow-xl","rgba(70,88,109,0.15)");
        mode.innerText = "LIGHT";
        darkMode = true;
        modeIcon.src = "./Images/sun-icon.svg"
        root.setProperty("--lm-icon-bg", "brightness(1000%)");


}

function enableLightMode(){
        root.setProperty("--lm-bg", "#f6f8ff");
        root.setProperty("--lm-bg-content", "#fefefe");
        root.setProperty("--lm-text", "#4b6a9b");
        root.setProperty("--lm-text-alt", "#2b3442");
        root.setProperty("--lm-shadow-xl", "rgba(70, 96, 187, 0.2)");
        mode.innerText = "DARK";
        darkMode = false;
        modeIcon.src = "./Images/moon-icon.svg";
        root.setProperty("--lm-icon-bg", "brightness(100%)");
}

const modeBtn = document.querySelector(".btn");

modeBtn.addEventListener("click", () => {
    if(darkMode){
        enableLightMode();
    }
    else{
        enableDarkMode();
    }
});

