    const sl1El = document.getElementById("sl1");
    const sl1 = document.querySelectorAll(".sli1");
    const pbt = document.getElementById("pbt");
    const nbt = document.getElementById("nbt");
    const d1Container = document.getElementById("d1");

    let ind = 0;

    // create d1
    sl1.forEach((_, i) => {
      const dt1 = document.createElement("div");
      dt1.className = "dt1" + (i === 0 ? " active" : "");
      dt1.addEventListener("click", () => mv1(i));
      d1Container.appendChild(dt1);
    });

    const d1 = document.querySelectorAll(".dt1");

    function up1() {
      sl1El.style.transform = `translateX(-${ind * 100}%)`;
      d1.forEach((dt1, i) => dt1.classList.toggle("active", i === ind));
    }

    function mv1(i) {
      ind = (i + sl1.length) % sl1.length;
      up1();
    }

    pbt.addEventListener("click", () => mv1(ind - 1));
    nbt.addEventListener("click", () => mv1(ind + 1));

    up1();