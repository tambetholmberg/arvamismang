// Numbri arvamise mäng edetabeliga – käivita: bun arvamismang.ts
// Edetabel salvestatakse faili edetabel.json samas kaustas, kus see skript.

type Tulemus = {
  nimi: string;
  punktid: number;
  katseid: number;
  kuupaev: string;
};

const EDETABELI_FAIL = `${import.meta.dir}/edetabel.json`;
const NAITA_PARIMAID = 10;

// Punktid: maksimaalselt 10, iga vale vastus -1 punkt (alla 0 ei lähe).
function arvutaPunktid(katseid: number): number {
  const valeVastuseid = katseid - 1;
  return Math.max(0, 10 - valeVastuseid);
}

async function loeEdetabel(): Promise<Tulemus[]> {
  const fail = Bun.file(EDETABELI_FAIL);
  if (!(await fail.exists())) return [];
  try {
    return (await fail.json()) as Tulemus[];
  } catch {
    console.log("Edetabeli faili ei õnnestunud lugeda, alustan tühjalt.");
    return [];
  }
}

async function salvestaEdetabel(tabel: Tulemus[]): Promise<void> {
  await Bun.write(EDETABELI_FAIL, JSON.stringify(tabel, null, 2));
}

function naitaEdetabel(tabel: Tulemus[], viimane?: Tulemus): void {
  const sorditud = [...tabel].sort(
    (a, b) => b.punktid - a.punktid || a.kuupaev.localeCompare(b.kuupaev)
  );

  console.log("\n======== EDETABEL ========");
  console.log("Koht  Nimi            Punktid  Katseid");
  sorditud.slice(0, NAITA_PARIMAID).forEach((t, i) => {
    const mark = t === viimane ? "  <- sina" : "";
    console.log(
      `${String(i + 1).padStart(3)}.  ${t.nimi.padEnd(15).slice(0, 15)} ${String(t.punktid).padStart(7)}  ${String(t.katseid).padStart(7)}${mark}`
    );
  });

  if (viimane) {
    const koht = sorditud.indexOf(viimane) + 1;
    if (koht > NAITA_PARIMAID) {
      console.log(`...\nSinu koht: ${koht}. (${viimane.punktid} punkti)`);
    }
  }
  console.log("==========================\n");
}

// --- Mängija nimi ---
let nimi = "";
while (!nimi) {
  nimi = (prompt("Sinu nimi:") ?? "").trim();
  if (!nimi) console.log("Nimi ei tohi olla tühi.");
}

const edetabel = await loeEdetabel();
if (edetabel.length > 0) naitaEdetabel(edetabel);

// Küsib, kas mängida uuesti. Tagastab true, kui vastus on "j".
function kasUuesti(): boolean {
  while (true) {
    const vastus = prompt("Kas mängid uuesti? (j/e):");
    if (vastus === null) return false;
    const v = vastus.trim().toLowerCase();
    if (v === "j" || v === "jah") return true;
    if (v === "e" || v === "ei") return false;
    console.log("Palun vasta j või e.");
  }
}

// --- Üks mänguring ---
async function mangi(): Promise<void> {
  const salanumber = Math.floor(Math.random() * 10) + 1;
  let katseid = 0;

  console.log(`Tere, ${nimi}! Mõtlesin välja numbri 1 kuni 10. Arva ära!`);

  while (true) {
    const sisend = prompt("Sinu pakkumine:");
    if (sisend === null) {
      console.log("\nMäng katkestati.");
      process.exit(0);
    }

    const pakkumine = Number(sisend.trim());

    if (!Number.isInteger(pakkumine) || pakkumine < 1 || pakkumine > 10) {
      console.log("Palun sisesta täisarv 1 kuni 10.");
      continue;
    }

    katseid++;

    if (pakkumine > salanumber) {
      console.log("Liiga suur!");
    } else if (pakkumine < salanumber) {
      console.log("Liiga väike!");
    } else {
      const punktid = arvutaPunktid(katseid);
      console.log(
        `Õige! Number oli ${salanumber}. Arvasid ära ${katseid}. katsega ja said ${punktid} punkti.`
      );

      const tulemus: Tulemus = {
        nimi,
        punktid,
        katseid,
        kuupaev: new Date().toISOString(),
      };
      edetabel.push(tulemus);
      await salvestaEdetabel(edetabel);
      naitaEdetabel(edetabel, tulemus);
      return;
    }
  }
}

// --- Mängutsükkel ---
do {
  await mangi();
} while (kasUuesti());

console.log(`Aitäh mängimast, ${nimi}!`);
