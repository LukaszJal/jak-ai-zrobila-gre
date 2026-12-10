/* Prompty pokazywane na slajdzie 7. Można je kopiować i przerabiać na własną grę. */
window.PROMPTS = [
  {
    tab: '💡 Pomysł',
    step: 'Krok 1: rozmowa i plan',
    text: `Chcę zrobić świąteczną grę imprezową dla rodzin w stylu
„telewizor + telefony jako piloty”.

- Telewizor (przeglądarka) pokazuje grę.
- Gracze dołączają telefonem: skanują kod QR z TV i wpisują imię.
  Bez instalowania aplikacji.
- Grają dzieci od 6 lat i dziadkowie.
- Na jednym serwerze może grać wiele rodzin naraz (pokoje z kodem).

Zaproponuj architekturę (Node.js + Socket.IO), opisz:
kto trzyma stan gry, co się dzieje po odświeżeniu TV albo telefonu
i jak sprzątać porzucone pokoje.
Daj 3 pomysły na gry. Najpierw plan, bez kodu. Rozumiesz to?`,
  },
  {
    tab: '🧱 Szkielet + Quiz',
    step: 'Krok 2: platforma i pierwsza gra',
    text: `Zbuduj platformę według planu. Menu ma 3 gry:
Świąteczny Quiz (gotowy), Kalambury pod choinką i Fabryka Mikołaja
(te dwie na razie z napisem „wkrótce”).

Quiz:
- 100 pytań w 10 świątecznych kategoriach, zrozumiałych od 6 lat,
  3 poziomy trudności, krótka ciekawostka do części pytań
- w każdej grze losuj 10 pytań (4 łatwe, 4 średnie, 2 trudne)
  i nie powtarzaj ich w kolejnych grach
- 4 kolorowe odpowiedzi z kształtami, 25 s na odpowiedź,
  500–1000 punktów zależnie od szybkości
- telewizor czyta pytanie na głos po polsku
- po pytaniu: poprawna odpowiedź, ranking, na końcu podium

Odświeżenie TV lub telefonu nie może przerwać gry.
Teksty po polsku i neutralne płciowo.
Uruchom i przetestuj w przeglądarce.`,
  },
  {
    tab: '✏️ Kalambury',
    step: 'Krok 3: druga gra',
    text: `Dodaj grę „Kalambury pod choinką”:

- gracze rysują po kolei; rysujący wybiera 1 z 3 haseł
  (łatwe / średnie / trudne), na wybór ma 15 s
- rysuje palcem na telefonie przez 70 s:
  7 kolorów, 3 grubości, cofnij, wyczyść
- rysunek pojawia się na żywo na telewizorze
  (wysyłaj kreski paczkami co ~45 ms, współrzędne 0–1000,
  sprawdzaj dane po stronie TV)
- pozostali zgadują na telefonach: 1 z 6 odpowiedzi z emoji,
  jedna próba, szybciej = więcej punktów
- rysujący dostaje bonus za każde trafienie
- 60 świątecznych haseł, na poziomie 3 śmieszne połączenia
  (np. „Renifer na nartach”)`,
  },
  {
    tab: '🏭 Fabryka',
    step: 'Krok 4: trzecia gra',
    text: `Dodaj grę kooperacyjną „Fabryka Mikołaja”:

- na TV widok fabryki z góry: taśma, z której zjeżdżają zabawki,
  stoły do pakowania i sanie Mikołaja
- każdy gracz steruje elfem: joystick na telefonie + przycisk turbo
- elf łapie zabawkę, kładzie ją na stole (pakowanie ~1,5 s),
  potem zanosi prezent do sań
- co 15–25 s przychodzi Krampus i kradnie prezenty;
  dotknięcie go przegania
- runda trwa 2 minuty, cele w gwiazdkach rosną z liczbą graczy
- fizyka i rysowanie (canvas, 60 klatek) działają na telewizorze,
  a telefon wysyła tylko kierunek`,
  },
  {
    tab: '🖼️ Grafiki',
    step: 'Krok 5: grafiki z Replicate',
    text: `Wygeneruj grafiki przez Replicate
(model black-forest-labs/flux-schnell, format 16:9, webp):
tło zimowego miasteczka nocą i okładki 3 gier.

Styl wspólny dla wszystkich: przytulna ilustracja 3D,
ciepłe światło, bez napisów i logotypów.

Obejrzyj wyniki i wygeneruj ponownie te,
na których są napisy albo logo.`,
  },
  {
    tab: '🧪 Testy',
    step: 'Krok 6: AI testuje grę',
    text: `Napisz test end-to-end w Puppeteer (Chrome bez okna):
1 telewizor i 3–4 telefony w osobnych kontekstach przeglądarki.

- boty dołączają do pokoju i przechodzą każdą grę:
  odpowiadają w quizie, rysują myszą w kalamburach,
  sterują joystickiem w fabryce
- dodaj parametr ?speed=4, który skraca wszystkie czasy
- odśwież TV w środku gry i sprawdź, czy gra wraca
- zbieraj błędy JavaScript i rób zrzuty ekranu;
  obejrzyj je i popraw to, co wygląda źle
- osobno: test obciążenia na 300 pokoi z pomiarem pamięci`,
  },
  {
    tab: '🚂 Railway',
    step: 'Krok 7: wdrożenie (najpierw plugin)',
    text: `# 1. Instalacja pluginu Railway w Claude Code (raz):
/plugin install railway@claude-plugins-official

# 2. Potem zwykła prośba:
Wrzuć tę grę na Railway i daj mi publiczny adres.
Sprawdź, czy serwer słucha na process.env.PORT,
czy kod QR prowadzi na https i czy połączenie
na żywo (WebSocket) działa.
Na koniec podaj adres dla telewizora i dla telefonów.

# Claude poprosi o zalogowanie i autoryzację
# w przeglądarce, a resztę zrobi sam.`,
  },
];
