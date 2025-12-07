document.addEventListener("DOMContentLoaded", () => {
    console.log("PostContainer element:", document.getElementById("postContainer"));
    const postId = new URLSearchParams(window.location.search).get("id");
    const postContainer = document.getElementById("postContainer");
    const commentsList = document.getElementById("commentsList");
    const commentForm = document.getElementById("commentForm");
    
    // Load post
    fetch("data/posts.json")
    .then(res => res.json())
    .then(posts => {
        const post = posts.find(p => String(p.id) === postId);
        if (!post) {
            postContainer.innerHTML = "<p>Post not found</p>";
            return;
        }
        const html = `
            <h1>${post.title}</h1>
            ${post.image ? `<img src="${post.image}" alt="${post.title}" style="max-width:100%;margin:1rem 0;">` : ""}
            <p>${post.content}</p>
        `;
        postContainer.innerHTML = html;
        console.log("Fetched posts:", posts);
        console.log("postId from URL:", postId);
        console.log("Matched post:", posts.find(p => p.id == postId));
    });
    // Load comments
    function loadComments() {
        const comments = JSON.parse(localStorage.getItem(`comments-${postId}`)) || [];
        commentsList.innerHTML = comments.map(c =>
        {
            const initial = c.name.charAt(0).toUpperCase();
            return `
            <div class="comment">
            <div class="avatar">${initial}</div>
            <div>
                <strong>${c.name}</strong>
                <p>${c.message}</p>
                </div>
            </div>
                
            `
           
        }
        ).join("");
    }
    loadComments();
    // Handle comment submit
    commentForm.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("nameInput").value.trim();
        const message = document.getElementById("messageInput").value.trim();
        if (!name || !message) return;
        // Load old comments
        const comments = JSON.parse(localStorage.getItem(`comments-${postId}`)) || [];
        // Add new one
        const newComment = { name, message };
        comments.push(newComment);
        // Save
        localStorage.setItem(`comments-${postId}`, JSON.stringify(comments));
        commentForm.reset();
        loadComments();
    });
});