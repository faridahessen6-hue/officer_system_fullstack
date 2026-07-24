const header = document.createElement('header');
header.className = 'w-full bg-slate-800/90 backdrop-blur-md border-b border-slate-700 py-4 px-8 flex justify-between items-center text-slate-100 sticky top-0 z-50 shadow-md';

// Create a wrapper for logo and navigation links
const navContainer = document.createElement('div');
navContainer.className = 'flex items-center gap-8';

// Logo / Title
const brand = document.createElement('div');
brand.className = 'text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent cursor-pointer flex items-center gap-2';
brand.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-blue-400">
  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
</svg>
<span>نظام الضباط</span>
`;
brand.addEventListener('click', () => {
  window.location.href = '../mession/mession.html';
});
navContainer.appendChild(brand);

// Navigation Links
const linksContainer = document.createElement('nav');
linksContainer.className = 'flex items-center gap-6';

const messionLink = document.createElement('a');
messionLink.textContent = 'تسجيل مأمورية';
messionLink.className = 'text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-base';
messionLink.addEventListener('click', () => {
  window.location.href = '../mession/mession.html';
});

const reportLink = document.createElement('a');
reportLink.textContent = 'التقارير';
reportLink.className = 'text-slate-300 hover:text-white font-medium transition-colors cursor-pointer text-base';
reportLink.addEventListener('click', () => {
  window.location.href = '../report/report.html';
});

linksContainer.appendChild(messionLink);
linksContainer.appendChild(reportLink);
navContainer.appendChild(linksContainer);
header.appendChild(navContainer);

// Create a wrapper for user info and sign out button
const userContainer = document.createElement('div');
userContainer.className = 'flex items-center gap-4';

const userSession = localStorage.getItem('user');
if (userSession) {
  const user = JSON.parse(userSession);
  
  // Welcome message with user name
  const welcomeText = document.createElement('span');
  welcomeText.className = 'text-sm text-slate-400 hidden sm:inline';
  welcomeText.innerHTML = `مرحباً، <strong class="text-slate-200">${user.name}</strong>`;
  userContainer.appendChild(welcomeText);
  
  // Sign Out Button
  const signOutBtn = document.createElement('button');
  signOutBtn.textContent = 'تسجيل خروج';
  signOutBtn.className = 'px-4 py-2 bg-slate-700 hover:bg-red-600 text-slate-200 hover:text-white font-semibold rounded-lg text-sm transition-all duration-300 cursor-pointer shadow active:scale-95';
  signOutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    window.location.href = '../sign/sign.html';
  });
  userContainer.appendChild(signOutBtn);
}

header.appendChild(userContainer);
document.body.prepend(header);

export default header;