async function Dogs() {
  try {
    const response = await fetch("https://random.dog/woof.json");

    if (!response.ok) {
      new Error("Nope");
    }

    data = await response.json();

    if (data.url.toLowerCase().endsWith(".mp4") || data.url.toLowerCase().endsWith(".webm")) {
      Dogs();
    }

    const dogPictures = document.getElementById("DP");

    dogPictures.src = data.url;
  } catch (error) {
    console.log(error);
  }
}