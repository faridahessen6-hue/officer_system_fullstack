// Verification that the user is logged in
const userSession = localStorage.getItem('user');
if (!userSession) {
    window.location.href = '../sign/sign.html';
}

const loggedInUser = JSON.parse(userSession);

// Main Container using Tailwind CSS
const container = document.createElement('div');
container.className = 'w-full max-w-lg mx-auto my-12 p-8 bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700 shadow-2xl flex flex-col gap-6 text-right';

// Title
const title = document.createElement('h1');
title.textContent = 'تسجيل مأمورية جديدة';
title.className = 'text-center text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2';
container.appendChild(title);

// Helper function to create form groups
function createFormGroup(labelText, inputElement) {
    const group = document.createElement('div');
    group.className = 'flex flex-col gap-2';
    
    const label = document.createElement('label');
    label.textContent = labelText;
    label.className = 'text-sm font-semibold text-slate-300';
    
    group.appendChild(label);
    group.appendChild(inputElement);
    return group;
}

// Input styling helper
function styleInput(element) {
    element.className = 'w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300';
}

// 1. Officer Name (pre-filled with logged-in user)
const inputOfficerName = document.createElement('input');
inputOfficerName.type = 'text';
inputOfficerName.placeholder = 'أدخل اسم الضابط';
inputOfficerName.value = loggedInUser.name || '';
styleInput(inputOfficerName);
container.appendChild(createFormGroup('اسم الضابط', inputOfficerName));

// 2. Mission Location
const inputLocation = document.createElement('input');
inputLocation.type = 'text';
inputLocation.placeholder = 'أدخل مكان المأمورية';
styleInput(inputLocation);
container.appendChild(createFormGroup('مكان المأمورية', inputLocation));

// 3. Mission Date
const inputDate = document.createElement('input');
inputDate.type = 'date';
styleInput(inputDate);
// Default to today
inputDate.value = new Date().toISOString().split('T')[0];
container.appendChild(createFormGroup('التاريخ', inputDate));

// 4. Mission Time
const inputTime = document.createElement('input');
inputTime.type = 'time';
styleInput(inputTime);
// Default to current time
const now = new Date();
const hours = String(now.getHours()).padStart(2, '0');
const minutes = String(now.getMinutes()).padStart(2, '0');
inputTime.value = `${hours}:${minutes}`;
container.appendChild(createFormGroup('الوقت', inputTime));

// 5. Mission Title
const inputTitle = document.createElement('input');
inputTitle.type = 'text';
inputTitle.placeholder = 'أدخل عنوان المأمورية';
styleInput(inputTitle);
container.appendChild(createFormGroup('عنوان المأمورية', inputTitle));

// 6. Mission Description
const textareaDescription = document.createElement('textarea');
textareaDescription.placeholder = 'أدخل وصف وتفاصيل المأمورية...';
textareaDescription.rows = 4;
textareaDescription.className = 'w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 resize-none';
container.appendChild(createFormGroup('الوصف', textareaDescription));

// 7. Status Select
const selectStatus = document.createElement('select');
styleInput(selectStatus);
const options = [
    { value: 'Pending', text: 'قيد الانتظار' },
    { value: 'In Progress', text: 'قيد التنفيذ' },
    { value: 'Completed', text: 'مكتملة' }
];
options.forEach(opt => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.text;
    option.className = 'bg-slate-800 text-slate-100';
    selectStatus.appendChild(option);
});
container.appendChild(createFormGroup('الحالة', selectStatus));

// Submit Button
const submitButton = document.createElement('button');
submitButton.textContent = 'تسجيل المأمورية';
submitButton.className = 'w-full mt-4 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 cursor-pointer active:scale-98';

submitButton.addEventListener('click', async (event) => {
    event.preventDefault();

    const formData = {
        title: inputTitle.value.trim(),
        description: textareaDescription.value.trim(),
        status: selectStatus.value,
        officerName: inputOfficerName.value.trim(),
        missionLocation: inputLocation.value.trim(),
        missionDate: inputDate.value,
        missionTime: inputTime.value
    };

    if (!formData.officerName || !formData.missionLocation || !formData.missionDate || !formData.missionTime || !formData.title || !formData.description) {
        alert("من فضلك أكمل جميع البيانات أولاً!");
        return;
    }

    try {
        const response = await fetch('http://localhost:5000/messions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            alert("🎉 تم تسجيل المأمورية بنجاح!");
            // Reset fields
            inputTitle.value = '';
            textareaDescription.value = '';
            inputLocation.value = '';
        } else {
            alert("❌ فشل التسجيل، حدث خطأ في الخادم.");
        }
    } catch (error) {
        console.error("خطأ في الاتصال بالباك اند:", error);
        alert("تعذر الاتصال بالسيرفر، تأكدي أن الباك اند يعمل!");
    }
});

container.appendChild(submitButton);
document.body.appendChild(container);

export default container;
