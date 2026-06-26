const title = document.createElement('h1');
title.textContent = ' تسجيل المأموريه';
title.style.textAlign = 'center';
title.style.fontSize = '2rem';
title.style.color = '#333';
title.style.fontFamily = 'Cairo, sans-serif';
title.style.marginBottom = '30px';

const container = document.createElement('div');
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
label1.textContent = ' اسم الظابط';
label1.style.marginBottom = '5px';
label1.style.color = '#333';
label1.style.fontFamily = 'Cairo, sans-serif';
label1.style.fontSize = '1.2rem';
label1.style.fontWeight = 'bold';

const input1 = document.createElement('input');
input1.type = 'text';
input1.placeholder = 'أدخل اسم الظابط';   
input1.style.width = '100%';
input1.style.padding = '12px';
input1.style.border = '1px solid #ccc';
input1.style.borderRadius = '5px';
input1.style.fontSize = '1rem';
input1.style.fontFamily = 'Cairo, sans-serif';

const label2 = document.createElement('label');
label2.textContent = 'مكان الماموريه';
label2.style.marginBottom = '5px';
label2.style.color = '#333';
label2.style.fontFamily = 'Cairo, sans-serif';
label2.style.fontSize = '1.2rem';
label2.style.fontWeight = 'bold';

const input2 = document.createElement('input');
input2.type = 'text';
input2.placeholder = 'أدخل مكان الماموريه';
input2.style.width = '100%';
input2.style.padding = '12px';
input2.style.border = '1px solid #ccc';
input2.style.borderRadius = '5px';
input2.style.fontSize = '1rem';
input2.style.fontFamily = 'Cairo, sans-serif';

const label3 = document.createElement('label');
label3.textContent = ' التاريخ';
label3.style.marginBottom = '5px';
label3.style.color = '#333';
label3.style.fontFamily = 'Cairo, sans-serif';
label3.style.fontSize = '1.2rem';
label3.style.fontWeight = 'bold';

const input3 = document.createElement('input');
input3.type= 'date';
input3.placeholder = 'أدخل التاريخ';
input3.style.width = '100%';
input3.style.padding = '12px';
input3.style.border = '1px solid #ccc';
input3.style.borderRadius = '5px';
input3.style.fontSize = '1rem';
input3.style.fontFamily = 'Cairo, sans-serif';

const label4 = document.createElement('label');
label4.textContent = 'الوقت';
label4.style.marginBottom = '5px';
label4.style.color = '#333';
label4.style.fontFamily = 'Cairo, sans-serif';
label4.style.fontSize = '1.2rem';
label4.style.fontWeight = 'bold';

const input4 = document.createElement('input');
input4.type = 'time';
input4.placeholder = 'أدخل الوقت';
input4.style.width = '100%';
input4.style.padding = '12px';
input4.style.border = '1px solid #ccc';
input4.style.borderRadius = '5px';
input4.style.fontSize = '1rem';
input4.style.fontFamily = 'Cairo, sans-serif';


const submitButton = document.createElement('button');
submitButton.textContent = 'تسجيل المأمورية';
submitButton.style.width = '100%';
submitButton.style.padding = '15px';
submitButton.style.backgroundColor = '#333';
submitButton.style.color = 'white';
submitButton.style.border = 'none';
submitButton.style.borderRadius = '5px';
submitButton.style.fontSize = '1.2rem';
submitButton.style.fontFamily = 'Cairo, sans-serif';
submitButton.style.cursor = 'pointer';
submitButton.style.marginTop = '10px';
submitButton.style.fontWeight = 'bold';

submitButton.addEventListener('mouseover', () => {
    submitButton.style.backgroundColor = '#555';
    submitButton.style.cursor = 'pointer';
});

submitButton.addEventListener('mouseout', () => {
    submitButton.style.backgroundColor = '#333';
    submitButton.style.cursor = 'pointer';
});





// ربط حدث الضغط بالزرار
submitButton.addEventListener('click', async (event) => {
    event.preventDefault(); // منع الصفحة من إعادة التحميل (Refresh)

    // 1. تجميع البيانات من خانات الإدخال (Inputs)
    const formData = {
        officerName: input1.value.trim(),      // اسم الضابط
        missionLocation: input2.value.trim(),  // مكان المأمورية
        missionDate: input3.value,             // التاريخ
        missionTime: input4.value              // الوقت
    };

    // 2. التحقق من أن المستخدم ملأ كل الخانات قبل الإرسال
    if (!formData.officerName || !formData.missionLocation || !formData.missionDate || !formData.missionTime) {
        alert("من فضلك أكمل جميع البيانات أولاً!");
        return; // أوقف التنفيذ لو في خانة فاضية
    }

    try {
        // 3. إرسال البيانات إلى الباك اند (اكتبي رابط الـ API الخاص بيكِ مكان الرابط ده)
        const response = await fetch('http://localhost:3000/api/missions', {
            method: 'POST', // نوع الطلب إرسال بيانات
            headers: {
                'Content-Type': 'application/json' // بنعرف السيرفر إن البيانات عبارة عن JSON
            },
            body: JSON.stringify(formData) // تحويل البيانات لنص يفهمه السيرفر
        });

        // 4. استقبال رد السيرفر
        if (response.ok) {
            const result = await response.json();
            alert("🎉 تم تسجيل المأمورية بنجاح في الباك اند!");
            
            // (اختياري) مسح الخانات بعد النجاح
            input1.value = '';
            input2.value = '';
        } else {
            alert("❌ فشل التسجيل، السيرفر رجع خطأ.");
        }

    } catch (error) {
        // في حالة وجود مشكلة في الاتصال بالسيرفر نفسه
        console.error("خطأ في الاتصال بالباك اند:", error);
        alert("تعذر الاتصال بالسيرفر، تأكدي أن الباك اند يعمل!");
    }
});







container.appendChild(title);
container.appendChild(label1);
container.appendChild(input1);
container.appendChild(label2);
container.appendChild(input2);
container.appendChild(label3);
container.appendChild(input3);
container.appendChild(label4);
container.appendChild(input4);
container.appendChild(submitButton);

document.body.appendChild(container);

export default container;
