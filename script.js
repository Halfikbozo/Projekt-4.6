$(document).ready(function () {

  var MAX_TITLE = 40;   // maksymalna długość tytułu
  var notes = [];       // lista notatek
  var nextId = 1;       // numer kolejnej notatki
  var editingId = null; // id edytowanej notatki (null = dodajemy nową)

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

  // Licznik znaków tytułu i blokada przycisku
  function updateCounter() {
    var length = $("#title").val().length;
    var tooLong = length > MAX_TITLE;

    $("#title-counter")
      .text(length + " / " + MAX_TITLE)
      .toggleClass("text-danger", tooLong);

    $("#save-btn").prop("disabled", tooLong);
  }

  $("#title").on("input", updateCounter);
  updateCounter();

  // Wyświetlanie notatek jako kafelków (z wyszukiwarką i filtrem kategorii)
  function renderNotes() {
    $("#notes").empty();

    // Tekst z wyszukiwarki, bez rozróżniania wielkości liter
    var query = $("#search").val().trim().toLowerCase();

    // Wybrana kategoria w filtrze
    var selectedCategory = $("#filter-category").val();

    // Notatka musi pasować do tekstu ORAZ do kategorii
    var visibleNotes = notes.filter(function (note) {
      var matchesText =
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query);

      var matchesCategory =
        selectedCategory === "all" || note.category === selectedCategory;

      return matchesText && matchesCategory;
    });

    // Licznik "Znaleziono: X z Y notatek"
    $("#found-counter").text(
      "Znaleziono: " + visibleNotes.length + " z " + notes.length + " notatek"
    );

    visibleNotes.forEach(function (note) {
      var tile = $("<div>").addClass("note note-" + note.category).attr("data-id", note.id);

      tile.append($("<h5>").text(note.title));
      tile.append($("<p>").addClass("note-content").text(note.content));
      tile.append($("<button>").addClass("btn btn-sm btn-secondary me-2 edit-btn").text("Edytuj"));
      tile.append($("<button>").addClass("btn btn-sm btn-danger delete-btn").text("Usuń"));

      $("#notes").append(tile);
    });
  }

  // Odświeżanie listy na żywo
  $("#search").on("input", renderNotes);
  $("#filter-category").on("change", renderNotes);

  // Przełączanie między formularzem a listą notatek
  function showView(view) {
    if (view === "form") {
      $("#form-view").show();
      $("#list-view").hide();
      $("#show-form").removeClass("btn-outline-light").addClass("btn-light");
      $("#show-list").removeClass("btn-light").addClass("btn-outline-light");
    } else {
      $("#form-view").hide();
      $("#list-view").show();
      $("#show-list").removeClass("btn-outline-light").addClass("btn-light");
      $("#show-form").removeClass("btn-light").addClass("btn-outline-light");
    }
  }

  $("#show-form").on("click", function () {
    showView("form");
  });

  $("#show-list").on("click", function () {
    showView("list");
  });

  // Usuwanie notatki (z obsługą trwającej edycji)
  $("#notes").on("click", ".delete-btn", function () {
    var id = Number($(this).closest(".note").attr("data-id"));

    notes = notes.filter(function (note) {
      return note.id !== id;
    });

    if (editingId === id) {
      editingId = null;
      $("#title, #content").val("");
      $("#save-btn").text("Zapisz");
      updateCounter();
    }

    renderNotes();
  });

  // Wczytanie notatki do formularza
  $("#notes").on("click", ".edit-btn", function () {
    var id = Number($(this).closest(".note").attr("data-id"));

    var note = notes.find(function (n) {
      return n.id === id;
    });

    editingId = note.id;

    $("#title").val(note.title);
    $("#content").val(note.content);
    $("#category").val(note.category);
    $("#title, #content").removeClass("is-invalid");

    updateCounter();
    $("#save-btn").text("Zapisz zmiany");

    // Po kliknięciu "Edytuj" przechodzimy do formularza
    showView("form");
  });

  // Kliknięcie kafelka rozwija lub zwija treść
  $("#notes").on("click", ".note", function (e) {
    // Kliknięcie w przycisk "Edytuj" lub "Usuń" nie rozwija kafelka
    if ($(e.target).closest("button").length) {
      return;
    }
    $(this).find(".note-content").toggle();
  });

  // Kliknięcie „Zapisz"
  $("#save-btn").on("click", function () {
    if (validate()) {
      var title = $("#title").val().trim();
      var content = $("#content").val().trim();
      var category = $("#category").val();

      // Edycja istniejącej notatki albo dodanie nowej
      if (editingId !== null) {
        var note = notes.find(function (n) {
          return n.id === editingId;
        });

        note.title = title;
        note.content = content;
        note.category = category;

        editingId = null;
        $("#save-btn").text("Zapisz");
      } else {
        notes.push({
          id: nextId++,
          title: title,
          content: content,
          category: category
        });
      }

      $("#title, #content").val("");
      updateCounter();
      renderNotes();

      // Po zapisaniu pokazujemy listę notatek
      showView("list");
    }
  });

  // Start aplikacji
  renderNotes();
  showView("form");

});