let txt = document.getElementById("txt");
let btn = document.getElementById("btn");
let section = document.getElementById("section");

let notesArr = JSON.parse(localStorage.getItem("notes")) || [];

function showNotes() {
    section.innerHTML = "";
    notesArr.forEach((noteText, index) => {
        let note = document.createElement("div");
        note.className = "note";
        
        let p = document.createElement("p");
        p.textContent = noteText;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => {
            notesArr.splice(index, 1);
            localStorage.setItem("notes", JSON.stringify(notesArr));
            showNotes();
        };

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => {
            txt.value = noteText;
            notesArr.splice(index, 1);
            localStorage.setItem("notes", JSON.stringify(notesArr));
            showNotes();
        };

        note.appendChild(p);
        note.appendChild(deleteBtn);
        note.appendChild(editBtn);
        section.appendChild(note);
    });
}

btn.addEventListener("click", function () {
    let text = txt.value.trim();
    if (text === "") {
        alert("Note is empty");
        return;
    }
    notesArr.push(text);
    localStorage.setItem("notes", JSON.stringify(notesArr));
    txt.value = "";
    showNotes();
});

window.onload = showNotes;
