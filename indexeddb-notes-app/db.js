let db;

const request = indexedDB.open("NotesDB", 1);

request.onupgradeneeded = function(e) {

    db = e.target.result;

    const store = db.createObjectStore("notes", {
        keyPath: "id",
        autoIncrement: true
    });

    store.createIndex("title", "title", { unique: false });
};

request.onsuccess = function(e) {

    db = e.target.result;

    displayNotes();

};