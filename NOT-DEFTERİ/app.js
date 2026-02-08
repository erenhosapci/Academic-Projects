let notes = [];

//Not Ekleme 
function addNote() {
    const title = document.getElementById("noteTitle").value;
    const content = document.getElementById("noteContent").value;
    if (title && content) {
        const note = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleString(),
            favorite: false
        };
        notes.push(note);
        document.getElementById("noteTitle").value = "";
        document.getElementById("noteContent").value = "";
        displayNotes();
    }
}

//Görüntüleme Notları
function displayNotes() {
    const notesContainer = document.getElementById("notesContainer");
    notesContainer.innerHTML = "";
    notes.forEach(note => {
        const noteDiv = document.createElement("div");
        noteDiv.className = "note";
        if (note.favorite) {
            noteDiv.classList.add("favorite");
        }

        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <p class="date">Oluşturulma Tarihi: ${note.date}</p>
            <button class="${note.favorite ? "unfavorite" : "favorite"}" onclick="toggleFavorite(${note.id})">
                ${note.favorite ? "Favoriden Kaldır" : "Favori"}
            </button>
            <button class="delete" onclick="deleteNote(${note.id})">Sil</button>
        `;
        notesContainer.appendChild(noteDiv);
    });
}

//Geçiş Favorileri
function toggleFavorite(id) {
    notes = notes.map(note => 
        note.id === id ? { ...note, favorite: !note.favorite } : note
    );
    notes.sort((a, b) => b.favorite - a.favorite);

    displayNotes();
}

//Not Silme
function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    displayNotes();
}

//Not Arama
function searchNotes() {
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const filteredNotes = notes.filter(note => 
        note.title.toLowerCase().includes(searchTerm) || 
        note.content.toLowerCase().includes(searchTerm)
    );

    if (filteredNotes.length === 0) {
        document.getElementById("notesContainer").innerText = "Aradığınız kritere uygun not bulunamadı.";
    } else {
        displayFilteredNotes(filteredNotes);
    }
}

//Favori Filtresi
function filterFavorites() {
    const favoriteFilter = document.getElementById("favoriteFilter").checked;
    const filteredNotes = favoriteFilter ? notes.filter(note => note.favorite) : notes;
    displayFilteredNotes(filteredNotes);
}

//Filtrelenmiş Notları Görüntüleme
function displayFilteredNotes(filteredNotes) {
    const notesContainer = document.getElementById("notesContainer");
    notesContainer.innerHTML = "";
    filteredNotes.forEach(note => {
        const noteDiv = document.createElement("div");
        noteDiv.className = "note";
        if (note.favorite) {
            noteDiv.classList.add("favorite");
        }

        noteDiv.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <p class="date">Oluşturulma Tarihi: ${note.date}</p>
            <button class="${note.favorite ? "unfavorite" : "favorite"}" onclick="toggleFavorite(${note.id})">
                ${note.favorite ? "Favoriden Kaldır" : "Favori"}
            </button>
            <button class="delete" onclick="deleteNote(${note.id})">Sil</button>
        `;
        notesContainer.appendChild(noteDiv);
    });
    
}
