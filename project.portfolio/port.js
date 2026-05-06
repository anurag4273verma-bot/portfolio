

const text = ["Web Developer", "Vedio Editor", "Frontend Developer"];
    let i = 0, j = 0, currentText = "", isDeleting = false;

    function type() {
      if (i < text.length) {
        if (!isDeleting && j <= text[i].length) {
          currentText = text[i].substring(0, j++);
        } else if (isDeleting && j >= 0) {
          currentText = text[i].substring(0, j--);
        }

        document.getElementById("typing").innerHTML = currentText;

        if (j == text[i].length) isDeleting = true;
        if (j == 0) {
          isDeleting = false;
          i++;
          if (i == text.length) i = 0;
        }
      }
      setTimeout(type, 100);
    }

    type();