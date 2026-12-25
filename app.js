
const player = document.getElementById("player");
const fileInput = document.getElementById("file");

let likes = 0;

// الإعجاب بالفيديو
function like() {
  likes++;
  const counter = document.getElementById("likes");
  if (counter) {
    counter.textContent = likes;
  }
}

// إضافة فيديو من الهاتف
if (fileInput) {
  fileInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      alert("الرجاء اختيار فيديو");
      return;
    }

    const videoURL = URL.createObjectURL(file);

    player.src = videoURL;
    player.controls = true;
    player.play();
  });
}

// التعليقات
function comment() {
  const text = prompt("اكتب تعليقك:");

  if (text && text.trim()) {
    alert("تمت إضافة تعليقك محلياً ❤️");
  }
}

// مشاركة التطبيق
async function share() {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "DyaaTok",
        text: "اكتشف عالم الفيديوهات مع DyaaTok!"
      });
    } catch (error) {
      console.log(error);
    }
  } else {
    alert("المشاركة غير مدعومة في هذا المتصفح");
  }
}

console.log("DyaaTok is ready!");
