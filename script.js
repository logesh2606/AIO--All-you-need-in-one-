    const slEl = document.getElementById("sl");
    const sl = document.querySelectorAll(".s");
    const prb = document.getElementById("prb");
    const nxb = document.getElementById("nxb");
    const dtc = document.getElementById("dt");

    let index = 0;

    // create dt
    sl.forEach((_, i) => {
      const d = document.createElement("div");
      d.className = "d" + (i === 0 ? " active" : "");
      d.addEventListener("click", () => mt(i));
      dtc.appendChild(d);
    });

    const dt = document.querySelectorAll(".d");

    function up() {
      slEl.style.transform = `translateX(-${index * 100}%)`;
      dt.forEach((d, i) => d.classList.toggle("active", i === index));
    }

    function mt(i) {
      index = (i + sl.length) % sl.length;
      up();
    }

    prb.addEventListener("click", () => mt(index - 1));
    nxb.addEventListener("click", () => mt(index + 1));

    up();