# Lokalno

Lokalno je web aplikacija koja povezuje lokalne proizvođače (poljoprivrednike, stočare, mlekare, pčelare, zanatlije) sa kupcima. Projekat je rađen u MERN steku (MongoDB, Express, React, Node.js).

Gost može da pregleda oglase, pretražuje ih, filtrira po mestu i vrsti proizvoda i vidi ih na mapi. Kad se registruje, korisnik može i da kupuje i da prodaje: ima korpu, čuva oglase, ocenjuje prodavce, vidi njihov kontakt i postavlja svoje oglase. Prodavac prihvata ili odbija narudžbine. Online plaćanje je samo simulacija. Administrator može da pregleda naloge i oglase, briše oglase i blokira korisnike.

U folderu `client` je React aplikacija (Vite), a u `server` je Express API.

## Pokretanje

Potreban je Node.js (verzija 20.19 ili novija) i MongoDB baza. Ja sam koristio MongoDB Atlas.

Prvo instalirati pakete u oba foldera:

```
cd server
npm install
cd ../client
npm install
```

U folderu `server` napraviti fajl `.env`, po uzoru na `.env.example`:

```
PORT=5000
MONGODB_URI=adresa_baze
MONGODB_DB_NAME=lokalno_app
JWT_SECRET=neki_tajni_tekst
CLIENT_URL=http://localhost:5173
```

Kod Atlasa treba u Network Access dodati IP adresu računara, inače server ne može da se poveže na bazu.

Server se pokreće iz foldera `server`:

```
npm run dev
```

A klijent iz foldera `client`, u drugom terminalu:

```
npm run dev
```

Aplikacija je onda na http://localhost:5173. Server radi na portu 5000. Ako se port promeni, u folderu `client` treba napraviti `.env` sa `VITE_API_URL=http://localhost:PORT`.

## Probni podaci

Da baza ne bi bila prazna, može se pokrenuti (iz foldera `server`):

```
npm run seed
```

Skripta ubacuje nekoliko prodavaca iz različitih gradova sa oglasima i jednog administratora. Svi probni nalozi imaju lozinku `lozinka123`:

- admin@lokalno.test (administrator)
- milica@lokalno.test, dragan@lokalno.test, jovana@lokalno.test, nikola@lokalno.test (prodavci)
- kupac@lokalno.test (kupac)

Ako se skripta pokrene ponovo, prvo briše stare probne podatke pa ih ubacuje iznova. Ostali nalozi i oglasi se ne diraju.

## Administrator

Postojeći nalog se može napraviti administratorom (iz foldera `server`):

```
npm run make-admin -- email@primer.com
```

Posle toga treba osvežiti stranicu i u meniju naloga se pojavi Administracija.
