async function getProfile() {
    const username = document.getElementById("username").value.trim();
    const profileDiv = document.getElementById("profile");

    if (username === "") return;

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        
        if (!response.ok) {
            profileDiv.innerHTML = "<p>User not found ❌</p>";
            return;
        }

        const data = await response.json();

        profileDiv.innerHTML = `
            <img src="${data.avatar_url}" alt="Profile Picture">
            <h3>${data.name || data.login}</h3>
            <p>${data.bio || "No bio available"}</p>
            <p>📦 Repos: ${data.public_repos}</p>
            <p>👥 Followers: ${data.followers}</p>
            <p>➡ Following: ${data.following}</p>
            <a href="${data.html_url}" target="_blank">View Profile</a>
        `;
    } catch (error) {
        profileDiv.innerHTML = "<p>Something went wrong ⚠</p>";
    }
}
