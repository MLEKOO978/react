Cat Quiz

Opis projektu

Cat Quiz to aplikacja internetowa, w której użytkownik odpowiada na pytania dotyczące ras kotów. Zdjęcia i informacje o kotach są losowo pobierane z zewnętrznego API TheCatAPI

Funkcje aplikacji

- Rozpoczęcie quizu ze strony głównej
- Losowanie zdjęć i informacji o rasach kotów
- Wyświetlanie czterech możliwych odpowiedzi do każdego pytania
- Pytania dotyczące rasy kota, jego pochodzenia lub historii
- Informowanie, czy wybrana odpowiedź jest poprawna
- Przyznawanie punktów za poprawne odpowiedzi
- Zakończenie quizu po utracie 3 punktów HP lub zdobyciu 100 punktów
- Wyświetlanie wyniku końcowego
- Wyświetlanie informacji o losowym kocie na osobnej stronie

 Wymagania

Do uruchomienia projektu potrzebne są:
- Node.js
- npm
- klucz API z serwisu TheCatAPI

Instalacja i uruchomienie

1. Pobierz projekt lub sklonuj repozytorium na komputer
2. wypakuj plik zip
3. Otwórz terminal w głównym folderze projektu
4. Zainstaluj zależności:

   npm install
 

4. W głównym folderze projektu utwórz plik env
5. Dodaj do pliku env swój klucz API uzyskany na stronie https://thecatapi.com

6. Uruchom aplikację:

   npm run dev

7. Otwórz w przeglądarce adres wyświetlony w terminalu 
Konfiguracja

Aplikacja korzysta z TheCatAPI do pobierania zdjęć i informacji o rasach kotów. Klucz API jest odczytywany ze zmiennej środowiskowej `VITE_CAT_API_KEY` zapisanej w pliku env
