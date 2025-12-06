  const BtnUp = document.getElementById("btn-up");

  window.addEventListener("scroll", function () {
    if (document.documentElement.scrollTop > 300) {
      BtnUp.style.display = "block";
    } else {
      BtnUp.style.display = "none";
    }
  });

 const messaggi = [
    "Clicca qui",
    "1.Soci",
    "2.Dipendenti",
    "3.Partner",
    "4.Istituti finanziari",
    "5.Fornitori",
    "6.Comunità locali",
    "7.Agricoltori",
    "8.Pubblica amministrazione e altre istituzioni",
    "9.Organizzazioni politiche e sindacali",
    "10.Associazioni di settore",
    "11.Scuole, università e centri di ricerca",
    "12.Clienti e consumatori",
  ];

  let indice = 0;

  function cambiaTesto() {
    const testo = document.getElementById("testo-casella");
    testo.style.opacity = 0;

    setTimeout(() => {
      indice = (indice + 1) % messaggi.length;
      testo.textContent = messaggi[indice];
      testo.style.opacity = 1;
    }, 300); // tempo uguale alla transizione CSS
  }

