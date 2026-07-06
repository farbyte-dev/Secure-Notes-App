
const SecureNotes = (function () {

  let password = "1234";   
  let notes = [];          

  function checkPassword(input) {
    return input === password;
  }

  function add(note) {
    notes.push(note);
  }

  function remove(index) {
    notes.splice(index, 1);
  }

  function getNotes() {
    return notes;
  }
  return {
    checkPassword,
    add,
    remove,
    getNotes
  };
})(); 



function unlock() {
  let input = document.getElementById("password").value;

  if (SecureNotes.checkPassword(input)) {
    document.getElementById("app").style.display = "block";
  } else {
    alert("Wrong Password ❌");
  }
}

function addNote() {
  let input = document.getElementById("noteInput");
  let value = input.value;

  if (!value) return;

  SecureNotes.add(value);
  input.value = "";

  displayNotes();
}

function deleteNote(index) {
  SecureNotes.remove(index);
  displayNotes();
}

function displayNotes() {
  let notesDiv = document.getElementById("notes");
  notesDiv.innerHTML = "";

  let notes = SecureNotes.getNotes();

  notes.forEach((note, i) => {
    notesDiv.innerHTML += `
      <div class="note">
        ${note}
        <button onclick="deleteNote(${i})">❌</button>
      </div>
    `;
  });
}
