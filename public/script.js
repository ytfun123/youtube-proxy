async function loadVideos(region) {
  const container = document.getElementById("video-list");
  container.innerHTML = "Завантаження...";
  
  try {
    const res = await fetch(`/videos?region=${region}`);
    const videos = await res.json();

    if (!Array.isArray(videos)) {
      container.innerHTML = "Помилка завантаження відео";
      return;
    }

    container.innerHTML = "";
    videos.forEach(video => {
      const div = document.createElement("div");
      div.classList.add("video-item");
      div.innerHTML = `
        <h3>${video.title}</h3>
        <iframe width="480" height="270" 
          src="https://pipedapi.mha.fi/watch?v=${video.videoId}" 
          frameborder="0" allowfullscreen></iframe>
      `;
      container.appendChild(div);
    });
  } catch (err) {
    container.innerHTML = "Помилка завантаження відео";
    console.error(err);
  }
}

// Завантажуємо відео за замовчуванням (США)
loadVideos('US');
