
const dialog = document.getElementById("infoDialog");

const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");

// فتح نافذة المعلومات
function showInfo(title, text) {
    dialogTitle.textContent = title;
    dialogText.textContent = text;
    dialog.showModal();
}

// زر تسجيل الدخول
document.getElementById("loginBtn").addEventListener("click", function() {
    showInfo(
        "تسجيل دخول اللاعبين",
        "نظام الحسابات قيد التجهيز. قريبًا ستتمكن من إنشاء حسابك وتسجيل الدخول."
    );
});

// أزرار المسابقات
document.querySelectorAll(".joinBtn").forEach(function(button) {
    button.addEventListener("click", function() {
        const contestName = button
            .closest(".contest-card")
            .querySelector("h3").textContent;

        showInfo(
            contestName,
            "هذه المسابقة قيد التجهيز. سيتم فتح التسجيل قريبًا."
        );
    });
});

// إغلاق النافذة
document.getElementById("closeDialog").addEventListener("click", function() {
    dialog.close();
});

document.getElementById("okDialog").addEventListener("click", function() {
    dialog.close();
});

// قائمة الموبايل
document.getElementById("menuBtn").addEventListener("click", function() {
    document.querySelector("nav").classList.toggle("open");
});

// إغلاق القائمة بعد اختيار صفحة
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.querySelector("nav").classList.remove("open");
    });
});

// تحديث السنة تلقائيًا
document.getElementById("year").textContent =
    new Date().getFullYear();

