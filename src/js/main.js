function setActive(button, ) {
    document.querySelectorAll("button").forEach((btn) => {
      btn.classList.remove("bg-blue-600", "text-white", "border-blue-600");
      btn.classList.add("bg-white", "text-black", "border-gray-300");
    });
    button.classList.add("bg-blue-600", "text-white", "border-blue-600");
    button.classList.remove("bg-white", "text-black", "border-gray-300");
  }
  function selectButton(selectedBtn,) {
    document.querySelectorAll("button").forEach((btn) => {
      btn.classList.remove("bg-blue-600", "text-white");
      btn.classList.add("border", "border-blue-600", "text-blue-600");
    });

    selectedBtn.classList.remove(
      "border",
      "border-blue-600",
      "text-blue-600"
    );
    selectedBtn.classList.add("bg-blue-600", "text-white");
  }