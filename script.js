$(document).ready(function () {

  var MAX_TITLE = 40; // maksymalna długość tytułu
  var notes = [];
  var nextId = 1;

  // Sprawdza formularz, zwraca true gdy wszystko jest poprawne
  function validate() {
    var title = $("#title").val().trim();
    var content = $("#content").val().trim();
    var ok = true;

    // Czyścimy poprzednie błędy
    $("#title, #content").removeClass("is-invalid");

    // Tytuł: niepusty
    if (title === "") {
      $("#title").addClass("is-invalid");
      $("#title-error").text("Tytuł nie może być pusty.");
      ok = false;
    }
    // Tytuł: maks. 40 znaków
    else if (title.length > MAX_TITLE) {
      $("#title").addClass("is-invalid");
      $("#title-error").text("Tytuł może mieć maksymalnie " + MAX_TITLE + " znaków.");
      ok = false;
    }

    // Treść: niepusta
    if (content === "") {
      $("#content").addClass("is-invalid");
      $("#content-error").text("Treść nie może być pusta.");
      ok = false;
    }

    return ok;
  }

    //wyświetlanie notatek jako kafelków
  function renderNotes() {
    $("#notes").empty();

    notes.forEach(function (note) {
      var tile = $("<div>").addClass("note note-" + note.category).attr("data-id", note.id);

      tile.append($("<h5>").text(note.title));
      tile.append($("<p>").addClass("note-content").text(note.content));
      tile.append($("<button>").addClass("btn btn-sm btn-secondary me-2 edit-btn").text("Edytuj"));
      tile.append($("<button>").addClass("btn btn-sm btn-danger delete-btn").text("Usuń"));

      $("#notes").append(tile);
    });
  }

  //usuwanie notatki
  $("#notes").on("click", ".delete-btn", function () {
    var id = Number($(this).closest(".note").attr("data-id"));

    notes = notes.filter(function (note) {
      return note.id !== id;
    });

    renderNotes();
  });

    // Kliknięcie „Zapisz"
  $("#save-btn").on("click", function () {
    if (validate()) {
      // ZMIENIONE: dodanie notatki zamiast console.log
      notes.push({
        id: nextId++,
        title: $("#title").val().trim(),
        content: $("#content").val().trim(),
        category: $("#category").val()
      });

      $("#title, #content").val("");
      updateCounter();
      renderNotes();
    }
  });

    //licznik znaków tytułu i blokada przycisku
  function updateCounter() {
    var length = $("#title").val().length;
    var tooLong = length > MAX_TITLE;

    $("#title-counter")
      .text(length + " / " + MAX_TITLE)
      .toggleClass("text-danger", tooLong);

    $("#save-btn").prop("disabled", tooLong);
  }

  //aktualizacja licznika na żywo
  $("#title").on("input", updateCounter);
  updateCounter();
});