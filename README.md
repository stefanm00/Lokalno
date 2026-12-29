# Lokalno

Lokalno je web aplikacija koja povezuje lokalne proizvođače (poljoprivrednike, stočare, mlekare, pčelare, zanatlije) sa kupcima. Rađena je kao projekat za fakultet.

Oglase svako može da pregleda, pretražuje i vidi na mapi. Uz nalog može i da se kupuje i da se prodaje, a administrator vodi računa o korisnicima i oglasima. Online plaćanje je samo simulacija.

## Šta je korišćeno

- Node.js 26 (potreban je bar 22.22)
- MongoDB Atlas, verzija baze 8.0
- Express 5 i Mongoose 9 na serveru
- React 19 i Vite 8 na klijentu
- Leaflet i OpenStreetMap za mapu

## Pokretanje

U folderu `server` treba napraviti fajl `.env` po uzoru na `.env.example` i u njega upisati adresu baze (`MONGODB_URI`) i neki tajni tekst (`JWT_SECRET`). U Atlasu, pod Network Access, treba dozvoliti IP adresu računara, inače server ne može da se poveže.

Server:

```
cd server
npm install
npm run dev
```

Klijent, u drugom terminalu:

```
cd client
npm install
npm run dev
```

Aplikacija se otvara na http://localhost:5173.

## Probni podaci

Komanda `npm run seed` (iz foldera `server`) ubacuje nekoliko prodavaca sa oglasima, jednog kupca i administratora. Lozinka za sve je `lozinka123`, a za prijavu mogu da se koriste na primer:

- kupac@lokalno.test
- milica@lokalno.test (prodavac)
- admin@lokalno.test (administrator)

Ako se komanda pokrene ponovo, probni nalozi se brišu i prave iznova. Ostali nalozi se ne diraju.
