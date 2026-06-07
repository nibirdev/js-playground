// ADD NOTE

const addBtn = document.getElementById("addNote");

addBtn.onclick = function() {

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (!title || !content) {
        alert("Please write title and content");
        return;
    }

    const tx = db.transaction("notes", "readwrite");
    const store = tx.objectStore("notes");

    store.add({
        title: title,
        content: content,
        date: new Date()
    });

    tx.oncomplete = function() {

        document.getElementById("title").value = "";
        document.getElementById("content").value = "";

        displayNotes();
    };

};


// DISPLAY NOTES

function displayNotes() {

    const notesDiv = document.getElementById("notes");
    notesDiv.innerHTML = "";

    const tx = db.transaction("notes", "readonly");
    const store = tx.objectStore("notes");

    const request = store.openCursor();

    request.onsuccess = function(e) {

        const cursor = e.target.result;

        if (cursor) {

            const note = cursor.value;

            const div = document.createElement("div");
            div.className = "note";

            div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick="editNote(${note.id})">Edit</button>
            <button onclick="deleteNote(${note.id})">Delete</button>
            `;

            notesDiv.appendChild(div);

            cursor.continue();
        }

    };

}


// DELETE NOTE

function deleteNote(id) {

    const tx = db.transaction("notes", "readwrite");
    const store = tx.objectStore("notes");

    store.delete(id);

    tx.oncomplete = function() {
        displayNotes();
    };

}


// EDIT NOTE

function editNote(id) {

    const tx = db.transaction("notes", "readonly");
    const store = tx.objectStore("notes");

    const request = store.get(id);

    request.onsuccess = function() {

        const note = request.result;

        document.getElementById("title").value = note.title;
        document.getElementById("content").value = note.content;

        deleteNote(id);

    };

}


// SEARCH NOTE

const searchInput = document.getElementById("search");

searchInput.onkeyup = function() {

    const value = searchInput.value.toLowerCase();

    const tx = db.transaction("notes", "readonly");
    const store = tx.objectStore("notes");

    const request = store.openCursor();

    const notesDiv = document.getElementById("notes");
    notesDiv.innerHTML = "";

    request.onsuccess = function(e) {

        const cursor = e.target.result;

        if (cursor) {

            const note = cursor.value;

            if (note.title.toLowerCase().includes(value)) {

                const div = document.createElement("div");
                div.className = "note";

                div.innerHTML = `
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                `;

                notesDiv.appendChild(div);
            }

            cursor.continue();
        }

    };

};