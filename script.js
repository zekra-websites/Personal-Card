// =================================
// بيانات العميل - غير من هنا بس
// =================================

const config = {

  name: "Allam Hossam",

  job: "مصور فوتوغرافيه وفديو",

  bio: "تصوير افراح و سيشنات و مؤتمرات ",

  location: "القاهرة، مصر",

  phone: "201070360693",

  whatsapp: "201070360693",

  email: "example@gmail.com",

  image: "images/profile.jpg",

  facebook: "https://www.facebook.com/allam.hossam.7?mibextid=ZbWKwL",

  instagram: "https://www.instagram.com/_allamhossam_photographer?jplx=MXFpYnoycGc1NjA4OQ==",

  tiktok: "https://www.tiktok.com/@allamhossam01?_r=1&_d=f71l20063230d0&sec_uid=MS4wLjABAAAAaPUkdkQ-PXfC9HTqeM4FmSx1jjl2XUOcuCO3S1qHGW44lw7NTczijDC6ex-qVvhg&share_author_id=6712737038536475654&sharer_language=en&source=h5_m&u_code=db6aha76i7bfl0&timestamp=1798309056&user_id=6799696125130966022&sec_user_id=MS4wLjABAAAADwuOsLf17h7jQWweZZfBEfd3MQF3OiGCpUad6NPsXs9YtNaklEj91CxuZMwU-qKT&item_author_type=2&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7720951892775290644&share_link_id=c399ca5c-fb1b-4f76-bbff-2f3812f51cdf&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b6880%2Cb5836&social_share_type=5&share_enter_from=others_homepage&item_author_type=2&enable_checksum=1",

 

};

// =================================

const $ = id => document.getElementById(id);

document.title = config.name + " | Personal Card";

$("name").textContent = config.name;
$("job").textContent = config.job;
$("bio").textContent = config.bio;
$("location").textContent = config.location;

$("profileImage").src = config.image;

// الاتصال

$("call").href = "tel:+" + config.phone;

// واتساب

const message = "أهلاً، بتواصل معاك من خلال الكارت الشخصي.";

$("whatsapp").href =
  "https://wa.me/" + config.whatsapp +
  "?text=" + encodeURIComponent(message);

$("whatsapp").target = "_blank";

// روابط السوشيال ميديا

const socialLinks = [

  {
    name: "فيسبوك",
    icon: "fa-brands fa-facebook",
    color: "#1877f2",
    url: config.facebook
  },

  {
    name: "إنستجرام",
    icon: "fa-brands fa-instagram",
    color: "#e1306c",
    url: config.instagram
  },

  {
    name: "تيك توك",
    icon: "fa-brands fa-tiktok",
    color: "#69c9d0",
    url: config.tiktok
  },

  {
    name: "الإيميل",
    icon: "fa-solid fa-envelope",
    color: "#ea4335",
    url: "mailto:" + config.email
  }

];

socialLinks.forEach(social => {

  if (!social.url) return;

  const link = document.createElement("a");

  link.className = "social";
  link.href = social.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  link.innerHTML = `
    <i class="${social.icon}"
       style="color:${social.color}"></i>
    <span>${social.name}</span>
  `;

  $("socials").appendChild(link);

});

// الوضع الليلي والنهاري

function setTheme(light) {

  document.body.classList.toggle("light", light);

  $("themeBtn").innerHTML = light
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';

  try {
    localStorage.setItem("lightTheme", light);
  } catch (e) {}

}

try {
  setTheme(localStorage.getItem("lightTheme") === "true");
} catch (e) {
  setTheme(false);
}

$("themeBtn").onclick = () => {

  setTheme(!document.body.classList.contains("light"));

};

// الإشعارات

let toastTimer;

function notify(message) {

  $("toast").textContent = message;
  $("toast").style.display = "block";

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    $("toast").style.display = "none";
  }, 2500);

}

// حفظ جهة الاتصال

$("saveContact").onclick = () => {

  const escapeVC = value =>
    String(value).replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,");

  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:" + escapeVC(config.name),
    "N:" + escapeVC(config.name) + ";;;;",
    "TITLE:" + escapeVC(config.job),
    "TEL;TYPE=CELL:+" + config.phone,
    "EMAIL:" + escapeVC(config.email),
    "END:VCARD"
  ].join("\r\n");

  const blob = new Blob(
    [vcard],
    { type: "text/vcard;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = config.name + ".vcf";

  document.body.appendChild(a);
  a.click();
  a.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  notify("تم تجهيز جهة الاتصال");

};

// مشاركة الكارت

$("shareCard").onclick = async () => {

  const url = window.location.href;

  if (navigator.share) {

    try {

      await navigator.share({
        title: config.name,
        text: "الكارت الشخصي - " + config.name,
        url: url
      });

      return;

    } catch (error) {

      if (error.name === "AbortError") return;

    }

  }

  try {

    await navigator.clipboard.writeText(url);
    notify("تم نسخ لينك الكارت");

  } catch (error) {

    window.prompt("انسخ لينك الكارت:", url);

  }

};