const btn = document.getElementById("btn");
const posts = document.getElementById("posts");
const searchBox = document.getElementById("searchBox");
const search = document.getElementById("search");

let allPosts = [];

// Display posts
function displayPosts(postList) {
    posts.innerHTML = "";

    postList.forEach(post => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h2>${post.id}</h2>
            <h2>${post.title}</h2>
            <p>${post.body}</p>

            <div class="info">
                <span>👍 ${post.reactions.likes}</span>
                <span>👀 ${post.views}</span>
            </div>

            <div class="tags">
                ${post.tags.map(tag => `<span>#${tag}</span>`).join("")}
            </div>
        `;

        posts.appendChild(card);
    });
}

// Load posts
btn.addEventListener("click", () => {
    btn.innerText = "Loading...";

    fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
            allPosts = data.posts;

            displayPosts(allPosts);

            btn.style.display = "none";        // Hide button
            searchBox.style.display = "flex";  // Show search bar above posts
        })
        .catch(err => {
            console.log(err);
            btn.innerText = "Try Again";
        });
});

// Search posts
search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    const filteredPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(value)
    );

    displayPosts(filteredPosts);
});