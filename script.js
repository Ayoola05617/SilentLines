document.addEventListener("DOMContentLoaded", () => {
  const postsContainer = document.getElementById("postsContainer");
  const searchInput = document.getElementById("searchInput");
  // Fetch and display posts
  fetch("data/posts.json")
    .then(res => res.json())
    .then(posts => {
      displayPosts(posts);
      // Search filter
      searchInput.addEventListener("input", e => {
        const value = e.target.value.toLowerCase();
        const filtered = posts.filter(post =>
          post.title.toLowerCase().includes(value) || post.content.toLowerCase().includes(value)
        );
        displayPosts(filtered);
      });
    })
    .catch(err => {
      postsContainer.innerHTML = "<p>Error loading posts.</p>";
      console.error("Failed to load posts:", err);
    });
  function displayPosts(posts) {
    postsContainer.innerHTML = "";
    if (!posts.length) {
      postsContainer.innerHTML = "<p>No posts found.</p>";
      return;
    }
    posts.forEach(post => {
      const postEl = document.createElement("div");
    postEl.classList.add("post-preview");

    //inner html
     const title = document.createElement("h2");
        title.textContent = post.title;
        const content = document.createElement("p");
        content.textContent = post.content.substring(0, 100) + "...";
        const link = document.createElement("a");
        link.href = `post.html?id=${post.id}`;
        link.textContent = "Read more";
        link.target = "_self";
        postEl.appendChild(title);
        if (post.image) {
        const img = document.createElement("img");
        img.src = post.image;
        img.alt = post.title;
        img.style.maxWidth = "100%";
        img.style.margin = "1rem 0";
        postEl.appendChild(img);
        }
        postEl.appendChild(content);
        postEl.appendChild(link);
      postsContainer.appendChild(postEl);
    });
  }

  const toggleBtn = document.getElementById("themeToggle");
 const icon = toggleBtn.querySelector("i");
 function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
  localStorage.setItem("theme", isDark ? "dark" : "light");
 }
 setTheme(localStorage.getItem("theme") === "dark");
 toggleBtn.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
 });
});