$(document).ready(function () {
  $("button").click(function () {
    let taskText = $("input").val().trim();

    if (taskText !== "") {
      $(".tasks ul").append(
        `<li>${taskText} <span class="delete">x</span></li>`
      );
      $("input").val("");
    }
  });

  $("input").keypress(function (e) {
    // console.log(e.which)
    if (e.which === 13) {
      $("button").click();
    }
  });

  $(document).on("click", ".tasks ul li", function () {
    $(this).toggleClass("done");
  });

  $(document).on("click", ".delete", function (e) {
    e.stopPropagation();
    $(this).parent().remove()
  });
});
