import { getMissionsByOfficerName } from '../../api/report-api.js';

const userSession = localStorage.getItem('user');
if (!userSession) {
    window.location.href = '../sign/sign.html';
}

const title = document.createElement('h1');
title.textContent = 'تقرير المأموريات';
title.style.textAlign = 'center';
title.style.fontSize = '2rem';
title.style.color = '#333';
title.style.fontFamily = 'Cairo, sans-serif';
title.style.marginBottom = '30px';

const container = document.createElement('div');
container.classList.add('report-container');

container.style.width = '70%';
container.style.maxWidth = '500px';
container.style.margin = '50px auto';
container.style.padding = '30px';
container.style.display = 'flex';
container.style.flexDirection = 'column';
container.style.gap = '20px';
container.style.backgroundColor = '#f9f9f9';
container.style.borderRadius = '10px';
container.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';

const label1 = document.createElement('label');
label1.textContent = 'اسم الظابط';
label1.style.marginBottom = '5px';
label1.style.color = '#333';
label1.style.fontFamily = 'Cairo, sans-serif';
label1.style.fontSize = '1.2rem';
label1.style.fontWeight = 'bold';

const input1 = document.createElement('input');
input1.type = 'text';
input1.placeholder = ' أدخل اسم الظابط';
input1.style.width = '100%';
input1.style.padding = '12px';
input1.style.border = '1px solid #ccc';
input1.style.borderRadius = '5px';
input1.style.fontSize = '1rem';
input1.style.fontFamily = 'Cairo, sans-serif';


const searchButton = document.createElement('button');
searchButton.textContent = 'بحث';
searchButton.style.width = '100%';
searchButton.style.padding = '15px';
searchButton.style.backgroundColor = '#333';
searchButton.style.color = 'white';
searchButton.style.border = 'none';
searchButton.style.borderRadius = '5px';
searchButton.style.fontSize = '1.2rem';
searchButton.style.fontFamily = 'Cairo, sans-serif';
searchButton.style.cursor = 'pointer';
searchButton.style.marginTop = '10px';
searchButton.style.fontWeight = 'bold';

searchButton.addEventListener('mouseover', () => {
    searchButton.style.backgroundColor = '#555';
});

searchButton.addEventListener('mouseout', () => {
    searchButton.style.backgroundColor = '#333';
});

const resultContainer = document.createElement('div');
resultContainer.style.marginTop = '20px';
resultContainer.style.padding = '20px';
resultContainer.style.backgroundColor = '#fff';
resultContainer.style.borderRadius = '5px';
resultContainer.style.border = '1px solid #ddd';
resultContainer.style.display = 'none';

const resultTitle = document.createElement('h2');
resultTitle.textContent = 'نتيجة البحث';
resultTitle.style.textAlign = 'center';
resultTitle.style.fontSize = '1.5rem';
resultTitle.style.color = '#333';
resultTitle.style.fontFamily = 'Cairo, sans-serif';
resultTitle.style.marginBottom = '15px';

const resultText = document.createElement('p');
resultText.style.fontSize = '1.2rem';
resultText.style.color = '#333';
resultText.style.fontFamily = 'Cairo, sans-serif';
resultText.style.textAlign = 'center';
resultText.style.margin = '10px 0';

searchButton.addEventListener('click', async () => {
    const officerName = input1.value.trim();
    try {
        const missions = await getMissionsByOfficerName(officerName);
        resultContainer.style.display = 'block';
        resultContainer.innerHTML = '';
        resultContainer.appendChild(resultTitle);

        if (missions.length === 0) {
            resultText.textContent = 'لا توجد مأموريات لهذا الضابط';
            resultContainer.appendChild(resultText);
        } else {
            missions.forEach(mission => {
                const missionCard = document.createElement('div');
                missionCard.style.padding = '10px';
                missionCard.style.borderBottom = '1px solid #eee';
                missionCard.style.marginBottom = '10px';
                missionCard.style.backgroundColor = '#fafafa';
                missionCard.style.borderRadius = '5px';
                missionCard.innerHTML = `
                    <h3 style="margin: 5px 0; color: #2c3e50;">${mission.title || 'بدون عنوان'}</h3>
                    <p style="margin: 5px 0; color: #555;">${mission.description || 'لا يوجد وصف'}</p>
                    <hr style="border: 0; border-top: 1px solid #ddd; margin: 10px 0;">
                    <p style="margin: 5px 0;"><strong>الحالة:</strong> <span style="color: ${mission.status === 'Completed' || mission.status === 'مكتملة' ? 'green' : mission.status === 'In Progress' || mission.status === 'قيد التنفيذ' ? 'orange' : 'red'}; font-weight: bold;">${mission.status || 'Pending'}</span></p>
                    <p style="margin: 5px 0;"><strong>المكان:</strong> ${mission.missionLocation}</p>
                    <p style="margin: 5px 0;"><strong>التاريخ:</strong> ${mission.missionDate}</p>
                    <p style="margin: 5px 0;"><strong>الوقت:</strong> ${mission.missionTime}</p>
                `;
                resultContainer.appendChild(missionCard);
            });
        }
    } catch (err) {
        alert('حدث خطأ أثناء البحث');
    }
});


container.appendChild(title);
container.appendChild(label1);
container.appendChild(input1);

container.appendChild(searchButton);
container.appendChild(resultContainer);

document.body.appendChild(container);

export default container;
