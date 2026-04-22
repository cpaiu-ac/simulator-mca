# SRN — Simulator Viteză MCA 🚀

Acest proiect reprezintă un **Sistem de Reglare Numerică (SRN)** pentru controlul vitezei unui Motor de Curent Alternativ (MCA), dezvoltat ca o aplicație web interactivă folosind **React**.

Aplicația simulează comportamentul unui sistem industrial de monitorizare și reglare, oferind feedback vizual în timp real, grafice de evoluție și mecanisme de protecție.

## ✨ Caracteristici Principale

* **Simulare Viteză (0–3000 RPM):** Control precis al turației prin intermediul unui Setpoint reglabil.
* **Grafic Waveform (Evoluție):** Vizualizarea în timp real a variației vitezei față de valoarea dorită.
* **Sistem de Semnalizare (±2%):** LED-uri de stare care indică dacă turația este în parametri optimi sau dacă există abateri.
* **Protecție la Supraturare:** Oprire automată a sistemului și declanșarea unei alarme dacă viteza depășește pragul de 3000 RPM.
* **Jurnal de Alarme:** Înregistrarea cronologică a tuturor evenimentelor importante (pornire, oprire, depășiri de limită, protecții).
* **Zgomot Simulat:** Posibilitatea de a adăuga perturbații în semnal pentru o simulare mai realistă.

## 🛠️ Tehnologii Utilizate

* **React.js:** Pentru structura componentelor și managementul stării.
* **Canvas API:** Folosit pentru randarea graficului de tip Waveform Chart.
* **CSS Modern:** Interfață stilizată cu un aspect industrial/cybernetic, optimizată pentru monitorizare.
* **SVG Dinamic:** Pentru randarea vitezometrului (Gauge).

## 🚀 Cum se rulează

1.  Asigură-te că ai [Node.js](https://nodejs.org/) instalat.
2.  Creează un proiect React (recomandat folosind Vite):
    ```bash
    npm create vite@latest simulator-mca -- --template react
    cd simulator-mca
    npm install
    ```
3.  Înlocuiește conținutul fișierului `src/App.jsx` cu codul din `SRN_MCA_Simulare.jsx`.
4.  Pornește aplicația:
    ```bash
    npm run dev
    ```

## 📝 Autor
Creat pentru disciplina **Sisteme Automate de Instruite și Programare (SAIP)**.