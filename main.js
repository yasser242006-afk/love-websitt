 // =========================
// ⚙️ كل شيء داخل الكود بدون أي متغير من القديم
// =========================

// جلب العناصر من الصفحة
document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".love-container");

    // حفظ شكل الصفحة الرئيسية
    const originalContent = container.innerHTML;

    // =========================
    // تشغيل الزر الرئيسي
    // =========================
    const button = document.getElementById("open-heart");
    const passwordInput = document.getElementById("password");

    button.addEventListener("click", function () {
        if (passwordInput.value !== "01017196560") {
            showMessage("❌ الباسورد غلط يا حمارة 😅💖");
        } else {
            showMessage("✅ اهلا بيكي في قلبي ❤️");
            setTimeout(() => {
                openLovePage();
            }, 1500);
        }
    });

    // =========================
    // دالة اظهار الرسالة
    // =========================
    function showMessage(text) {
        let oldMsg = document.getElementById("msg");
        if (oldMsg) oldMsg.remove();

        let msg = document.createElement("div");
        msg.id = "msg";
        msg.innerText = text;
        msg.style.marginTop = "15px";
        msg.style.color = "#fff";
        msg.style.fontWeight = "bold";
        msg.style.textShadow = "0 0 10px black";

        container.appendChild(msg);
    }

    // =========================
    // فتح صفحة العداد والرسالة
    // =========================
    function openLovePage() {

        container.innerHTML = `
            <div class="back-btn">⬅ رجوع</div>

            <div class="counter-group">
                <h2 class="counter-title">من أول ما حبيتك ❤️</h2>
                <div class="counter-wrapper">
                    <div class="time-box"><span id="years">0</span><small>سنة</small></div>
                    <div class="time-box"><span id="months">0</span><small>شهر</small></div>
                    <div class="time-box"><span id="days">0</span><small>يوم</small></div>
                    <div class="time-box"><span id="hours">0</span><small>ساعة</small></div>
                    <div class="time-box"><span id="minutes">0</span><small>دقيقة</small></div>
                    <div class="time-box"><span id="seconds">0</span><small>ثانية</small></div>
                </div>
            </div>

            <div class="message-group">
                <p id="typed-message"></p>
            </div>
        `;

        document.querySelector(".back-btn").addEventListener("click", () => {
            container.innerHTML = originalContent;
            setupMain(); // اعادة تفعيل الزر
        });

        startCounter();
        typeMessage();
        enableManualDrag();
    }

    // =========================
    // إعادة تفعيل الصفحة الرئيسية
    // =========================
    function setupMain() {
        const button = document.getElementById("open-heart");
        const passwordInput = document.getElementById("password");

        button.addEventListener("click", function () {
            if (passwordInput.value !== "06062008") {
                showMessage("❌ الباسورد غلط يا حمارة 😅💖");
            } else {
                showMessage("✅ اهلا بيكي في قلبي ❤️");
                setTimeout(() => {
                    openLovePage();
                }, 1500);
            }
        });
    }

    // =========================
    // العداد الاحترافي
    // =========================
    function startCounter() {

        const loveStartDate = new Date("2025-01-01T00:00:00");

        function update() {
            const now = new Date();
            let diff = now - loveStartDate;

            let seconds = Math.floor(diff / 1000);
            let minutes = Math.floor(seconds / 60);
            let hours = Math.floor(minutes / 60);
            let days = Math.floor(hours / 24);

            let years = Math.floor(days / 365);
            days %= 365;

            let months = Math.floor(days / 30);
            days %= 30;

            hours %= 24;
            minutes %= 60;
            seconds %= 60;

            animateValue("years", years);
            animateValue("months", months);
            animateValue("days", days);
            animateValue("hours", hours);
            animateValue("minutes", minutes);
            animateValue("seconds", seconds);
        }

        update();
        setInterval(update, 1000);
    }

    // حركة الأرقام
    function animateValue(id, value) {
        const element = document.getElementById(id);
        if (element && element.innerText != value) {
            element.classList.add("flip");
            setTimeout(() => {
                element.innerText = value;
                element.classList.remove("flip");
            }, 150);
        }
    }

    // =========================
    // كتابة الرسالة تدريجي
    // =========================
    function typeMessage() {
        const text = "بقولك ي هبه أنا شخص عادي م ڪنت مؤمن بالحب لغاية مانتي ظهرتي فاجئة غيرتي ڪل حاجه....حبيتڪ م عشان شكلك بس احترامك وتربيتك ونفسي بجد تكوني من نصيبي بدعي ليل نهار ليكي وكل تفكير ليكي نفسي هشوف فرحتك وابتسامتك ي صاحبة عيون الغزال ايوة انتي صاحبت عيون الغزال الموقع ده عمله عشانك انتي وبس اعمل اي حاجه عشان هشوفك مبسوطه... بصي انا م رديت ادخل اكلمك ويبقاا من اولها حاجه حرام قولت لا عارف شوق صعب بس استحمل عشان واثق في ربنا وفي كل دعوة دعتها لي هيستجبها ليا حتي لو م كتبتك من نصيبي في الدنيا ممكن تكتبك من نصيبي في الاخره...(بحبك)";
        const element = document.getElementById("typed-message");

        let i = 0;
        function typing() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(typing, 40);
            }
        }
        typing();
    }

    // =========================
    // تحريك الجروب يدوي (انت اللي تتحكم)
    // =========================
    function enableManualDrag() {
        let isDragging = false;
        let startY;
        let scrollTop;

        const container = document.querySelector(".love-container");

        container.addEventListener("mousedown", (e) => {
            isDragging = true;
            startY = e.clientY;
            scrollTop = container.offsetTop;
        });

        container.addEventListener("mousemove", (e) => {
            if(!isDragging) return;
            let dy = e.clientY - startY;
            container.style.top = `${scrollTop + dy}px`;
        });

        container.addEventListener("mouseup", () => { isDragging = false; });
        container.addEventListener("mouseleave", () => { isDragging = false; });

        // تاتش موبايل
        container.addEventListener("touchstart", (e) => {
            isDragging = true;
            startY = e.touches[0].clientY;
            scrollTop = container.offsetTop;
        });

        container.addEventListener("touchmove", (e) => {
            if(!isDragging) return;
            let dy = e.touches[0].clientY - startY;
            container.style.top = `${scrollTop + dy}px`;
        });

        container.addEventListener("touchend", () => { isDragging = false; });
    }

});