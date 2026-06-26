const title = document.createElement('h1');
title.textContent = 'تسجيل مأموريه جديده';
title.style.textAlign = 'center';
title.style.fontSize = '2rem';
title.style.color = '#333';
title.style.fontFamily = 'Cairo, sans-serif';

const container = document.createElement('div');
container.style.width = '70%';
container.style.maxWidth = '1200px';
container.style.margin = '0 auto';
container.style.padding = '20px'
container.style.display = 'flex'
container.style.flexDirection = 'column'
container.style.gap = '20px'


const label = document.createElement('label');
label.textContent = 'اسم المأمورية';
label.style.marginBottom = '5px';
label.style.color = '#333';
label.style.fontFamily = 'Cairo, sans-serif';
label.style.fontSize = '1.5rem';

const input = document.createElement('input');
input.type = 'text';
input.style.width = '70%';       
input.style.padding = '10px';
input.style.border = '1px solid #ccc';
input.style.borderRadius = '5px';

const label2 = document.createElement('label');
label2.textContent = 'اسم الظابط';
label2.style.marginBottom = '5px'; 
label2.style.color = '#333';
label2.style.fontFamily = 'Cairo, sans-serif';
label2.style.fontSize = '1.5rem';


const input2 = document.createElement('input');
input2.type = 'text';
input2.style.width = '70%';
input2.style.padding = '10px';
input2.style.border = '1px solid #ccc';
input2.style.borderRadius = '5px';

const label3 = document.createElement('label');
label3.textContent = 'مكان المأموريه';
label3.style.marginBottom = '5px';
label3.style.color = '#333';
label3.style.fontFamily = 'Cairo, sans-serif';
label3.style.fontSize = '1.5rem';

const input3 = document.createElement('input');
input3.type = 'text';
input3.style.width = '70%';
input3.style.padding = '10px';
input3.style.border = '1px solid #ccc';
input3.style.borderRadius = '5px';

const label4 = document.createElement('label');
label4.textContent = 'تاريخ البدايه';
label4.style.marginBottom = '5px';
label4.style.color = '#333';
label4.style.fontFamily = 'Cairo, sans-serif';
label4.style.fontSize = '1.5rem';

const input4 = document.createElement('input');
input4.type = 'date';
input4.style.width = '70%';
input4.style.padding = '10px';
input4.style.border = '1px solid #ccc';
input4.style.borderRadius = '5px';



const label6 = document.createElement('label');
label6.textContent = 'الوقت';
label6.style.marginBottom = '5px';
label6.style.color = '#333';
label6.style.fontFamily = 'Cairo, sans-serif';
label6.style.fontSize = '1.5rem';

const input6 = document.createElement('input');
input6.type = 'time';
input6.style.width = '70%';
input6.style.padding = '10px';
input6.style.border = '1px solid #ccc';
input6.style.borderRadius = '5px';


container.appendChild(title);
container.appendChild(label);
container.appendChild(input);
container.appendChild(label2);
container.appendChild(input2);
container.appendChild(label3);
container.appendChild(input3);
container.appendChild(label4);
container.appendChild(input4);
container.appendChild(label6);
container.appendChild(input6);
document.body.appendChild(container);

export default container;

