# Simulace státu (webová hra)

Jednoduchá browser hra, kde jako předseda vlády řídíš tři klíčové metriky:
- rozpočet,
- spokojenost obyvatel,
- stabilitu státu.

## Jak spustit

Stačí otevřít `index.html` v prohlížeči.

## Herní pravidla

- Každé kliknutí na **Další kolo** vyvolá náhodnou událost.
- Událost upraví statistiky.
- Hra končí, když:
  - rozpočet klesne pod `-50 mld Kč`, nebo
  - spokojenost/stabilita spadne na `10 %` a méně,
  - nebo přežiješ 12 kol (celé volební období).
