// DOM-i elemendid, mille väärtusi me hiljem muudame
const personalInfoList = document.querySelector('.personal-info-list'); // Isiklik informatsioon
const profileImage = document.querySelector('.carousel-image-button img'); // Profiilipilt
const descriptionText = document.querySelector('.description-text'); // Lühitutvustus
const educationList = document.querySelector('.education-list'); // Hariduskäik
const experienceList = document.querySelector('.experience-list'); // Töökogemus
const skillsList = document.querySelector('.skills-list'); // Oskused ja tarkvara
const languagesList = document.querySelector('.languages-list'); // Keeled
const footerName = document.querySelector('.footer-name'); // Nimi jaluses

// Kui leht on laetud, täidame andmed JSON-failist
window.onload = () => {
    // Laadime JSON-andmed
    fetch('data/cv.json')
        .then(response => response.json())
        .then(data => {
            console.log(data);

            // Täidame isikliku informatsiooni
            let fullName = data.first_name + ' ' + data.last_name; // Ees- ja perekonnanimi kokku

            let personalInfo = [
                { icon: 'fa-user', text: 'Nimi: ' + fullName },
                { icon: 'fa-calendar', text: 'Vanus: ' + data.age },
                { icon: 'fa-envelope', text: 'E-post: ' + data.email },
                { icon: 'fa-phone', text: 'Telefon: ' + data.phone },
                { icon: 'fa-car', text: data.driving_license },
                { icon: 'fa-location-dot', text: 'Elukoht: ' + data.location }
            ];

            for (let i = 0; i < personalInfo.length; i++) {
                let li = document.createElement('li'); // Loome uue listi elemendi
                let icon = document.createElement('i'); // Loome ikooni
                icon.classList.add('fa-solid', personalInfo[i].icon); // Lisame ikooni klassid

                li.appendChild(icon); // Lisame ikooni listi elemendi sisse
                li.append(' ' + personalInfo[i].text); // Lisame teksti ikooni järele
                personalInfoList.appendChild(li); // Lisame listi
            }

            profileImage.alt = fullName; // Pildi alt-tekst
            footerName.textContent = fullName; // Nimi jaluses

            // Täidame lühitutvustuse
            for (let i = 0; i < data.description.length; i++) {
                let p = document.createElement('p'); // Loome uue lõigu
                p.textContent = data.description[i]; // Täidame selle tekstiga
                descriptionText.appendChild(p); // Lisame lõigu
            }

            // Täidame hariduskäigu
            for (let i = 0; i < data.education.length; i++) {
                let li = document.createElement('li');
                let school = document.createElement('strong'); // Kooli nimi
                let period = document.createElement('span'); // Õppimise aeg

                school.textContent = data.education[i].school;
                period.textContent = data.education[i].period;

                li.appendChild(school); // Lisame kooli nime
                li.append(' – ' + data.education[i].field); // Lisame eriala
                li.appendChild(period); // Lisame õppimise aja

                educationList.appendChild(li); // Lisame hariduskäigu listi
            }

            // Täidame töökogemuse
            for (let i = 0; i < data.experience.length; i++) {
                let item = document.createElement('div');
                item.classList.add('experience-item'); // Ühe töökoha plokk

                let jobTitle = document.createElement('h3'); // Amet ja ettevõte
                jobTitle.textContent = data.experience[i].position + ' – ' + data.experience[i].company;

                let jobDate = document.createElement('p'); // Töötamise aeg
                jobDate.classList.add('experience-date');
                jobDate.textContent = data.experience[i].period;

                let tasksList = document.createElement('ul'); // Tööülesannete list

                for (let j = 0; j < data.experience[i].tasks.length; j++) {
                    let li = document.createElement('li');
                    li.textContent = data.experience[i].tasks[j]; // Üks tööülesanne
                    tasksList.appendChild(li);
                }

                item.appendChild(jobTitle); // Lisame ameti
                item.appendChild(jobDate); // Lisame aja
                item.appendChild(tasksList); // Lisame tööülesanded

                experienceList.appendChild(item); // Lisame töökoha töökogemuse alla
            }

            // Täidame oskused
            for (let i = 0; i < data.skills.length; i++) {
                let div = document.createElement('div');
                let skillTitle = document.createElement('h3'); // Oskuste grupi pealkiri
                let skillText = document.createElement('p'); // Oskuste loetelu

                skillTitle.textContent = data.skills[i].title;
                skillText.textContent = data.skills[i].items;

                div.appendChild(skillTitle);
                div.appendChild(skillText);

                skillsList.appendChild(div); // Lisame oskuste grupi
            }

            // Täidame keeled
            for (let i = 0; i < data.languages.length; i++) {
                let li = document.createElement('li');
                li.textContent = data.languages[i].language + ' – ' + data.languages[i].level; // Keel ja tase
                languagesList.appendChild(li);
            }
        });
}
