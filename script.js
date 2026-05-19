// دالة لتحديث الساعة
function updateClock() {
    // جلب الوقت الحالي من الجهاز
    let now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = "AM";

    // تحويل النظام من 24 ساعة إلى 12 ساعة
    if (hours >= 12) {
        ampm = "PM";
        // إذا كانت الساعة أكبر من 12 (مثل 13، 14) نطرح منها 12
        if (hours > 12) {
            hours = hours - 12;
        }
    }
    // منتصف الليل يكون الساعة 0، نجعله 12
    if (hours === 0) {
        hours = 12;
    }

    // إضافة الصفر قبل الأرقام التي تتكون من خانة واحدة (مثل 9 تصبح 09)
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // دمج الوقت ووضعه داخل عناصر الـ HTML
    document.getElementById('time').innerText = `${hours}:${minutes}:${seconds}`;
    document.getElementById('ampm').innerText = ampm;
}

// استدعاء الدالة فوراً حتى لا يكون هناك تأخير لثانية واحدة عند فتح الصفحة
updateClock();

// تحديث الدالة كل 1000 ملي ثانية (ثانية واحدة)
setInterval(updateClock, 1000);