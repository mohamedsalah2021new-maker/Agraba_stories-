
// var value = false;

// function doc_opening(){
//     if(value == false){

//     const image = document.getElementById("doc_ing");
//     const video = document.createElement('video');
//     video.src = '../vedios/bosatalaa.mp4';
//     video.muted = true;
//     video.autoplay = true;
//     video.playsInline= true;
//      video.controls = false;
//     image.replaceWith(video);

//     value = true;
//     }else{
//         document.getElementById("doc_ing").style.display = "block";
//         document.getElementById("doc_video").style.display = "none";
//         document.getElementById("doc_video").pause();

//     value = false;
// }
// }









// let value = false;

// function doc_opening() {
//     if (value == false) {
        
        
        
//         document.getElementById("doc_ing").style.display = "none";
        
        
//         document.getElementById("doc_video").style.display = "block";
//         document.getElementById("doc_video").src = "../vedios/bosatalaa.mp4";
//         document.getElementById("doc_video").muted = true;
//         document.getElementById("doc_video").playsInline = true;
//         document.getElementById("doc_video").controls = false;
        
        
//         document.getElementById("doc_video").play();
        
//         value = true;
        
//     } else {
        
        
        
//         document.getElementById("doc_ing").style.display = "block";
        
        
//         document.getElementById("doc_video").style.display = "none";
//         document.getElementById("doc_video").pause();
        
//         value = false;
//     }
// }
















let value = false;

function doc_opening() {
    if (value == false) {
        // --- حالة الفتح ---
        // لاحظ هنا استخدمنا doc_ing بنفس الحروف اللي في الـ HTML
        document.getElementById("doc_ing").style.display = "none";
        
        // إظهار الفيديو وتحديد خصائصه
        document.getElementById("doc_video").style.display = "block";
        document.getElementById("doc_video").src = "../vedios/video_2026-08-12_00-47-13.mp4";
        // document.getElementById("doc_video").muted = true;
        document.getElementById("doc_video").playsInline = true;
        document.getElementById("doc_video").controls = false;
        
        // تشغيل الفيديو
        document.getElementById("doc_video").play();
        document.getElementById("doc_video").style.alignItems = "center";
        document.getElementById("doc_video").style.paddingRight = "500px";


        // تغيير نص الزرار
        document.querySelector(".bee-btn").innerText = "اغلق الوثيقه";
        
        value = true;
        
    } else {
        // --- حالة القفل ---
        // إرجاع الصورة
        document.getElementById("doc_ing").style.display = "block";
        
        // إخفاء الفيديو وإيقافه
        document.getElementById("doc_video").style.display = "none";
        document.getElementById("doc_video").pause();

        // رجوع نص الزرار لحالته الأصلية
        document.querySelector(".bee-btn").innerText = "افتح الوثيقه";
        
        value = false;
    }
}
















const swiper = new Swiper('.myStorySwiper', {
  effect: 'fade', // تأثير التلاشي بيدي طابع درامي للقصص أكتر من السحب العادي
  fadeEffect: {
    crossFade: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  keyboard: {
    enabled: true, // السماح بالتقليب باستخدام أسهم الكيبورد
  },
});














function opengate() {
    // 1. إخفاء الصورة فوراً عند الضغط
    const gateImg = document.getElementById("gate");
    if (gateImg) gateImg.style.display = "none";

    // 2. الانتظار 3 ثواني
    setTimeout(() => {
        const ved2 = document.getElementById("ved2");
        const slider = document.querySelector(".myStorySwiper");

        if (ved2) {
            // نشيل كلاس الإخفاء ونحط كلاس الظهور التدريجي
            ved2.classList.remove("hidden");
            ved2.classList.add("fade-in");
            document.querySelector(".text-open-gate").style.display="none";
            ved2.play();

            
            

            // 3. لما الفيديو يخلص تماماً
            ved2.addEventListener("ended", function() {
                ved2.classList.remove("fade-in");
                ved2.classList.add("hidden"); // إخفاء الفيديو بعد انتهائه
                
                // إظهار السلايدر
                if (slider) {
                    slider.classList.remove("hide-swiper");
                    slider.style.display = "block";
                    
                    const swiper = new Swiper('.myStorySwiper', {
    // أي إعدادات تانية كنت كاتبها سيبها زي ما هي (زي الأسهم والنقاط)
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
    },
    
    // السطرين دول هم اللي هيحلوا مشكلة الظهور بعد الإخفاء
    observer: true,
    observeParents: true,
});

                }
            });
        }
    }, 500); // 3 ثواني
}

