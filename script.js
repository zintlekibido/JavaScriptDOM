const generateButton = document.getElementById("generateButton");
    const resetButton = document.getElementById("resetButton");
    const spellArea = document.getElementById("spellArea");
    const ingredientsList = document.getElementById("ingredientsList");

    const colors = ["orange", "lightblue", "purple", "gold", "pink"];
    let timer = null;

    generateButton.addEventListener("click", startSpell);
    resetButton.addEventListener("click", resetSpell);

    function startSpell() {
      const ingredients = ingredientsList.getElementsByTagName("li");
      if (ingredients.length === 0) return;

      clearInterval(timer);
      generateButton.disabled = true;

      let countdown = 3;
      spellArea.textContent = countdown;
      countdown--;

      timer = setInterval(() => {
        if (countdown > 0) {
          spellArea.textContent = countdown;
          countdown--;
        } else {
          clearInterval(timer);
          timer = null;
          generateButton.disabled = false;
          generateSpell(ingredients);
        }
      }, 1000);
    }

    function generateSpell(ingredients) {
      const randomIndex = Math.floor(Math.random() * ingredients.length);
      const spell = ingredients[randomIndex].textContent.trim();
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      spellArea.textContent = `✨ ${spell} ✨`;
      spellArea.style.backgroundColor = randomColor;
    }

    function resetSpell() {
      clearInterval(timer);
      timer = null;
      generateButton.disabled = false;
      spellArea.textContent = "";
      spellArea.style.backgroundColor = "";
    }