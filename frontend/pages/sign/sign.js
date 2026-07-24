const userSession = localStorage.getItem('user');
if (userSession) {
    window.location.href = '../mession/mession.html';
}

const mainContainer = document.createElement('div');
mainContainer.className = 'w-full max-w-md mx-auto my-12 p-8 bg-slate-800/80 backdrop-blur-md rounded-2xl border border-slate-700 shadow-2xl flex flex-col gap-6 text-right';

const header = document.createElement('div');
header.className = 'text-center flex flex-col gap-2 mb-4';

const logo = document.createElement('div');
logo.className = 'w-16 h-16 bg-blue-500/10 text-blue-500 rounded-2xl mx-auto flex items-center justify-center border border-blue-500/20 shadow-inner mb-2';
logo.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
</svg>
`;
header.appendChild(logo);

const title = document.createElement('h1');
title.textContent = 'نظام إدارة الضباط';
title.className = 'text-3xl font-extrabold text-slate-100';
header.appendChild(title);

const subtitle = document.createElement('p');
subtitle.textContent = 'الرجاء تسجيل الدخول أو إنشاء حساب جديد للبدء';
subtitle.className = 'text-sm text-slate-400';
header.appendChild(subtitle);

mainContainer.appendChild(header);

const tabsContainer = document.createElement('div');
tabsContainer.className = 'flex w-full bg-slate-900/60 p-1 rounded-xl border border-slate-700/50 mb-2';

const loginTab = document.createElement('button');
loginTab.textContent = 'تسجيل الدخول';
loginTab.className = 'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer bg-blue-600 text-white shadow';

const registerTab = document.createElement('button');
registerTab.textContent = 'إنشاء حساب';
registerTab.className = 'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer text-slate-400 hover:text-slate-200';

tabsContainer.appendChild(loginTab);
tabsContainer.appendChild(registerTab);
mainContainer.appendChild(tabsContainer);

const form = document.createElement('form');
form.className = 'flex flex-col gap-5';

const nameGroup = document.createElement('div');
nameGroup.className = 'flex flex-col gap-2 transition-all duration-300 hidden';

const nameLabel = document.createElement('label');
nameLabel.textContent = 'الاسم الكامل';
nameLabel.className = 'text-sm font-semibold text-slate-300';

const nameInput = document.createElement('input');
nameInput.type = 'text';
nameInput.placeholder = 'أدخل اسمك بالكامل';
nameInput.className = 'w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300';

nameGroup.appendChild(nameLabel);
nameGroup.appendChild(nameInput);
form.appendChild(nameGroup);

const emailGroup = document.createElement('div');
emailGroup.className = 'flex flex-col gap-2';

const emailLabel = document.createElement('label');
emailLabel.textContent = 'البريد الإلكتروني';
emailLabel.className = 'text-sm font-semibold text-slate-300';

const emailInput = document.createElement('input');
emailInput.type = 'email';
emailInput.placeholder = 'example@domain.com';
emailInput.className = 'w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300';

emailGroup.appendChild(emailLabel);
emailGroup.appendChild(emailInput);
form.appendChild(emailGroup);

const passwordGroup = document.createElement('div');
passwordGroup.className = 'flex flex-col gap-2';

const passwordLabel = document.createElement('label');
passwordLabel.textContent = 'كلمة المرور';
passwordLabel.className = 'text-sm font-semibold text-slate-300';

const passwordInput = document.createElement('input');
passwordInput.type = 'password';
passwordInput.placeholder = '••••••••';
passwordInput.className = 'w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300';

passwordGroup.appendChild(passwordLabel);
passwordGroup.appendChild(passwordInput);
form.appendChild(passwordGroup);


const actionButton = document.createElement('button');
actionButton.type = 'submit';
actionButton.textContent = 'تسجيل الدخول';
actionButton.className = 'w-full mt-2 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all duration-300 cursor-pointer active:scale-98';
form.appendChild(actionButton);

mainContainer.appendChild(form);
document.body.appendChild(mainContainer);

let currentMode = 'login';

function switchMode(mode) {
    currentMode = mode;
    if (mode === 'login') {
        loginTab.className = 'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer bg-blue-600 text-white shadow';
        registerTab.className = 'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer text-slate-400 hover:text-slate-200';

        nameGroup.classList.add('hidden');
        nameInput.required = false;

        subtitle.textContent = 'الرجاء تسجيل الدخول للبدء';
        actionButton.textContent = 'تسجيل الدخول';
    } else {
        registerTab.className = 'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer bg-blue-600 text-white shadow';
        loginTab.className = 'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer text-slate-400 hover:text-slate-200';

        nameGroup.classList.remove('hidden');
        nameInput.required = true;

        subtitle.textContent = 'الرجاء ملء البيانات لإنشاء حساب جديد';
        actionButton.textContent = 'إنشاء الحساب';
    }
}

loginTab.addEventListener('click', (e) => {
    e.preventDefault();
    switchMode('login');
});

registerTab.addEventListener('click', (e) => {
    e.preventDefault();
    switchMode('register');
});


form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        alert('الرجاء إدخال البريد الإلكتروني وكلمة المرور');
        return;
    }

    if (currentMode === 'register') {
        const name = nameInput.value.trim();
        if (!name) {
            alert('الرجاء إدخال الاسم الكامل');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password })
            });

            if (response.ok) {
                alert('🎉 تم إنشاء الحساب بنجاح! الرجاء تسجيل الدخول الآن.');
                switchMode('login');
                // Clear fields
                nameInput.value = '';
                passwordInput.value = '';
            } else {
                const errData = await response.json();
                alert(`❌ فشل إنشاء الحساب: ${errData.error || 'خطأ في الخادم'}`);
            }
        } catch (error) {
            console.error('Registration error:', error);
            alert('تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك اند!');
        }
    } else {
        try {
            const response = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const user = await response.json();
                localStorage.setItem('user', JSON.stringify(user));
                alert(`🎉 مرحباً بك مجدداً ${user.name}!`);
                window.location.href = '../mession/mession.html';
            } else {
                const errData = await response.json();
                alert(`❌ فشل تسجيل الدخول: ${errData.error || 'بيانات الاعتماد غير صحيحة'}`);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك اند!');
        }
    }
});
