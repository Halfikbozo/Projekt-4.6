$(document).ready(function () {

  var MAX_TITLE = 40; // maksymalna długość tytułu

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

  // Kliknięcie „Zapisz"
  $("#save-btn").on("click", function () {
    if (validate()) {
      // Tymczasowo: zapis dojdzie w commicie z kafelkami
      console.log("Formularz poprawny");
    }
  });

});