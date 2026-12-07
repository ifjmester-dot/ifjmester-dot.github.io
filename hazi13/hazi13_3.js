const postSelect = document.getElementById("postSelect");
    const listBtn = document.getElementById("listBtn");
    const commentsList = document.getElementById("commentsList");

    async function loadPosts() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await response.json();

        posts.forEach((post) => {
          const option = document.createElement("option");
          option.value = post.id;
          option.textContent = `${post.id} - ${post.title}`;
          postSelect.appendChild(option);
        });
      } catch (error) {
        console.error("Hiba a postok betöltésekor:", error);
      }
    }

    async function loadComments() {
      const postId = postSelect.value;
      if (!postId) {
        commentsList.innerHTML = "<li>Előbb válassz ki egy postot!</li>";
        return;
      }

      commentsList.innerHTML = "<li>Kommentek betöltése...</li>";

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
        );
        const comments = await response.json();

        commentsList.innerHTML = "";
        comments.forEach((comment) => {
          const li = document.createElement("li");
          li.innerHTML = `<strong>${comment.name}</strong> (${comment.email}):<br>${comment.body}`;
          commentsList.appendChild(li);
        });
      } catch (error) {
        console.error("Hiba a kommentek betöltésekor:", error);
        commentsList.innerHTML = "<li>Nem sikerült betölteni a kommenteket.</li>";
      }
    }

    listBtn.addEventListener("click", loadComments);
    loadPosts();