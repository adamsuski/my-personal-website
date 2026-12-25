---
title: "Rynek mocy po 2030 roku: czy rozwiąże problem missing money?"
date: 2025-12-26
lang: pl
summary: "Przez limity cen część elektrowni i magazynów nie zarabia tyle, ile potrzebuje. Rynek mocy może w dużej mierze to wyrównać, ale im bliżej zerowych emisji, tym trudniej go dobrze ustawić."
pair: capacity-market-and-missing-money
---
Na podstawie artykułu [Missing Money and Market-Based Adequacy in Deeply Decarbonized Power Systems with Long-Duration Energy Storage](https://ieeexplore.ieee.org/document/11316365) ([wersja bezpłatna](https://arxiv.org/abs/2508.20913)), napisanego z Eliną Spyrou i Richardem Greenem.

Wyobraźmy sobie elektrownię potrzebną tylko wtedy, gdy zapotrzebowanie jest bardzo duże i nie wieje. W kilka godzin musi zarobić na cały rok. To może się udać, bo gdy prądu brakuje, ceny mocno rosną. Większość rynków ogranicza jednak ich wysokość, a na europejskim rynku dnia następnego obowiązuje [wspólna cena maksymalna](https://www.omie.es/sites/default/files/2026-02/acer-decision-02-2026-on-harmonised-maximum-and-minimum-clearing-price-for-day-ahead.pdf). To, czego elektrownia przez taki limit nie zarobi, ekonomiści nazywają missing money, czyli brakującymi pieniędzmi.

Rynek mocy ma ten brak uzupełnić. Płaci elektrowniom i magazynom za to, że są gotowe do pracy, kiedy prądu brakuje. Taki rynek ma i Wielka Brytania, i Polska.

## Co limit cen robi z magazynami

Zbudowaliśmy model systemu wzorowanego na brytyjskim, z danymi pogodowymi z kilkudziesięciu lat. Limit ceny ustawiliśmy dużo niżej, niż dla odbiorców jest warta niedostarczona megawatogodzina. Długoterminowe magazyny nie pokrywały wszystkich kosztów, a w najgorszym przypadku brakowało im około połowy. Gdy nic tego limitu nie równoważyło, niedostarczonej energii było kilka razy więcej.

## Na ile rynek mocy to wyrównuje

Dopóki emisje nie były bardzo bliskie zera, system z rynkiem mocy kosztował prawie tyle samo co system, w którym ceny mogły swobodnie rosnąć. Przy najostrzejszym limicie emisji różnica urosła i częściej brakowało energii.

Z rynkiem mocy średnie ceny energii były niższe, ale odbiorcy płacili dodatkowo za moc. W sumie wychodziło podobnie, tyle że ceny były stabilniejsze.

## Za ile liczy się megawat magazynu

Na każdym rynku mocy trzeba ustalić, za ile liczy się megawat danej technologii. Elektrownia gazowa liczy się prawie w całości, a krótko działająca bateria znacznie mniej, bo szybko się rozładuje. W Polsce nazywa się to korekcyjnym współczynnikiem dyspozycyjności. W naszym modelu współczynnik dla magazynu rósł z liczbą godzin, przez które magazyn mógł pracować. Zaniżenie szkodziło bardziej niż zawyżenie: powstawało mniej magazynów, energia drożała, a niedoborów było więcej.

## W Gruzji wyszło inaczej

We [wcześniejszym artykule o Gruzji](https://ieeexplore.ieee.org/document/10465256), napisanym z Debabratą Chattopadhyayem i Claire Nicolas, nawet niski limit cen zmieniał niewiele, bo dzięki elektrowniom wodnym ceny zwykle były jeszcze niższe. Rynek mocy podnosił tam koszt dla odbiorców, a poza suchymi latami wystarczał rynek, który płaci tylko za energię.

## Co z tego wynika

Współczynniki dla magazynów ustalałbym według czasu pracy i aktualizował, gdy zmienia się system. Blisko zera emisji rozważyłbym też kontrakty długoterminowe. Nasz model buduje system od zera i pomija sieć, dlatego bardziej ufam kierunkowi wyników niż dokładnej skali efektów.

## A w Polsce?

Rynek mocy działa u nas na podstawie ustawy z 2017 roku, a na rachunkach widać go jako opłatę mocową. Pod koniec listopada 2026 roku [„Parkiet” pisał](https://www.parkiet.com/energetyka/art45560971-polska-energetyka-zyska-nowe-wsparcie), że rząd wstępnie uzgodnił z Komisją Europejską nowy rynek mocy dla elektrowni gazowych i magazynów, a aukcje mają ruszyć jesienią 2027 roku. Patrzyłbym przede wszystkim na współczynnik dla magazynów. W aukcji na 2029 rok [był jeszcze wysoki](https://www.forum-energii.eu/9-aukcja-rynku-mocy), a rok później [spadł kilkukrotnie](https://wysokienapiecie.pl/115693-rynek-mocy-zaskoczyl-elektrowniami-gazowymi-i-bateriami/). Sposób jego liczenia mocno wpłynie na to, jakie magazyny u nas powstaną.

*Aktualizacja: grudzień 2026.*
