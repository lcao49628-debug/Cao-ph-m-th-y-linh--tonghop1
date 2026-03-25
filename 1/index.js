let songs = JSON.parse(localStorage.getItem("songs")) || [];

function render(data = songs) {
  let html = "";

  for (let i = 0; i < data.length; i++) {
    html += `
      <tr>
        <td>${data[i].id}</td>
        <td>${data[i].name}</td>
        <td>${data[i].singer}</td>
        <td>
          <button onclick="deleteSong(${data[i].id})">Xóa</button>
        </td>
      </tr>
    `;
  }

  document.getElementById("list").innerHTML = html;
}

function addSong() {
  let name = document.getElementById("name").value;
  let singer = document.getElementById("singer").value;

  if (name === "" || singer === "") {
    alert("Nhập đầy đủ!");
    return;
  }

  let newSong = {
    id: songs.length + 1,
    name: name,
    singer: singer
  };

  songs.push(newSong);

  localStorage.setItem("songs", JSON.stringify(songs));

  document.getElementById("name").value = "";
  document.getElementById("singer").value = "";

  render();
}

function deleteSong(id) {
  songs = songs.filter(s => s.id !== id);

  localStorage.setItem("songs", JSON.stringify(songs));

  render();
}

document.getElementById("search").addEventListener("input", function() {
  let key = this.value.toLowerCase();

  let result = songs.filter(s =>
    s.name.toLowerCase().includes(key)
  );

  render(result);
});

render();