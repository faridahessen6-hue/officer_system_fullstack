const header = document.createElement('header');
header.className = 'header';
header.style.display = 'flex';
// header.style.justifyContent = 'space-between';
header.style.alignItems = 'center';
header.style.backgroundColor = '#2c3e50';
header.style.padding = '20px';
header.style.color = 'white';



const title = document.createElement('h1');
title.textContent = 'التقارير';
title.addEventListener('click', () => {
  window.location.href = '../pages/report/report.html';
});
title.style.margin = '0';
title.style.fontSize = '1.8rem';
title.style.color = 'white';
title.style.cursor = 'pointer';
title.style.marginLeft = '700px';


const title1 = document.createElement('h1');
title1.textContent = 'التسجيل';
title1.addEventListener('click', () => {
  window.location.href = '../pages/login/login.html';
});
title1.style.margin = '50px';
title1.style.fontSize = '1.8rem';
title1.style.color = 'white';
title1.style.cursor = 'pointer';
title1.style.marginLeft = '100px';

header.appendChild(title);
header.appendChild(title1);

document.body.prepend(header);

export default header;